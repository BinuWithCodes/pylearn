/**
 * Python runtime tracer harness using sys.settrace.
 * Injected into Pyodide worker to capture step-by-step execution frames,
 * stack frames, heap pointers, and delta changes with a 1,000-step safety cap.
 */

export const PYTHON_TRACER_HARNESS = `
import sys
import io
import json
import traceback

class _StepLimitExceeded(Exception):
    pass

def _safe_repr(val, max_len=80):
    try:
        r = repr(val)
        if len(r) > max_len:
            return r[:max_len-3] + "..."
        return r
    except Exception:
        return "<unprintable>"

def _get_val_type(val):
    if isinstance(val, bool):
        return "bool"
    elif isinstance(val, int):
        return "int"
    elif isinstance(val, float):
        return "float"
    elif isinstance(val, str):
        return "str"
    elif val is None:
        return "None"
    elif isinstance(val, list):
        return "list"
    elif isinstance(val, dict):
        return "dict"
    elif isinstance(val, set):
        return "set"
    elif isinstance(val, tuple):
        return "tuple"
    else:
        return "custom"

def _is_compound(val):
    return isinstance(val, (list, dict, set, tuple)) or (hasattr(val, '__dict__') and not isinstance(val, (int, float, str, bool, type(None))))

def _trace_python_execution(code_str, max_steps=1000):
    out_buf = io.StringIO()
    err_buf = io.StringIO()
    old_out = sys.stdout
    old_err = sys.stderr
    sys.stdout = out_buf
    sys.stderr = err_buf

    frames = []
    heap_pool = {}
    truncated = False
    infinite_loop = False
    error_info = None

    def serialize_heap_object(obj):
        obj_id = id(obj)
        obj_type = _get_val_type(obj)
        elements = []

        if isinstance(obj, list):
            for item in obj:
                is_comp = _is_compound(item)
                item_id = id(item) if is_comp else None
                elements.append({
                    "value": _safe_repr(item),
                    "targetHeapId": item_id
                })
                if is_comp and item_id not in heap_pool:
                    serialize_heap_object(item)
        elif isinstance(obj, dict):
            for k, v in obj.items():
                is_comp = _is_compound(v)
                v_id = id(v) if is_comp else None
                elements.append({
                    "key": str(k),
                    "value": _safe_repr(v),
                    "targetHeapId": v_id
                })
                if is_comp and v_id not in heap_pool:
                    serialize_heap_object(v)
        elif isinstance(obj, (set, tuple)):
            for item in obj:
                is_comp = _is_compound(item)
                item_id = id(item) if is_comp else None
                elements.append({
                    "value": _safe_repr(item),
                    "targetHeapId": item_id
                })
                if is_comp and item_id not in heap_pool:
                    serialize_heap_object(item)
        elif hasattr(obj, '__dict__'):
            for k, v in obj.__dict__.items():
                if not k.startswith('_'):
                    is_comp = _is_compound(v)
                    v_id = id(v) if is_comp else None
                    elements.append({
                        "key": str(k),
                        "value": _safe_repr(v),
                        "targetHeapId": v_id
                    })
                    if is_comp and v_id not in heap_pool:
                        serialize_heap_object(v)

        heap_pool[obj_id] = {
            "id": obj_id,
            "type": obj_type,
            "repr": _safe_repr(obj),
            "elements": elements
        }
        return obj_id

    def trace_func(frame, event, arg):
        nonlocal truncated, infinite_loop
        # Only trace code in user-defined script (<string>)
        filename = frame.f_code.co_filename
        if filename != "<string>":
            return trace_func

        if len(frames) >= max_steps:
            truncated = True
            infinite_loop = True
            sys.settrace(None)
            raise _StepLimitExceeded()

        # Capture call stack
        call_stack = []
        curr = frame
        stack_depth = 0
        while curr and curr.f_code.co_filename == "<string>" and stack_depth < 20:
            frame_locals = {}
            for k, v in curr.f_locals.items():
                if k.startswith('__') and k.endswith('__'):
                    continue
                if k.startswith('_trace_') or k == '_StepLimitExceeded':
                    continue

                is_comp = _is_compound(v)
                target_id = serialize_heap_object(v) if is_comp else None

                frame_locals[k] = {
                    "name": k,
                    "type": _get_val_type(v),
                    "repr": _safe_repr(v),
                    "isPointer": is_comp,
                    "targetHeapId": target_id
                }

            call_stack.append({
                "id": f"frame-{stack_depth}-{curr.f_code.co_name}",
                "funcName": curr.f_code.co_name,
                "line": curr.f_lineno,
                "filename": curr.f_code.co_filename,
                "variables": frame_locals
            })
            curr = curr.f_back
            stack_depth += 1

        # Detect delta from previous frame
        delta_desc = None
        if frames:
            prev_frame = frames[-1]
            if call_stack and prev_frame.get('callStack'):
                curr_vars = call_stack[0]['variables']
                prev_vars = prev_frame['callStack'][0]['variables']
                for var_name, var_info in curr_vars.items():
                    if var_name not in prev_vars:
                        delta_desc = f"{var_name} = {var_info['repr']}"
                        var_info['changed'] = True
                        break
                    elif prev_vars[var_name]['repr'] != var_info['repr'] or prev_vars[var_name].get('targetHeapId') != var_info.get('targetHeapId'):
                        delta_desc = f"{var_name} updated to {var_info['repr']}"
                        var_info['changed'] = True
                        break

        # Snapshot heap current state
        heap_snapshot = {k: dict(v) for k, v in heap_pool.items()}

        frames.append({
            "step": len(frames),
            "line": frame.f_lineno,
            "event": event,
            "funcName": frame.f_code.co_name,
            "callStack": call_stack,
            "heap": heap_snapshot,
            "stdout": out_buf.getvalue(),
            "deltaDescription": delta_desc
        })

        return trace_func

    user_globals = {
        "__name__": "__main__",
        "__doc__": None,
    }

    try:
        sys.settrace(trace_func)
        try:
            exec(code_str, user_globals)
        finally:
            sys.settrace(None)
    except _StepLimitExceeded:
        truncated = True
        infinite_loop = True
    except Exception as e:
        sys.settrace(None)
        tb_lines = traceback.extract_tb(sys.exc_info()[2])
        err_line = tb_lines[-1].lineno if tb_lines else 1
        error_info = {
            "type": type(e).__name__,
            "message": str(e),
            "line": err_line
        }
    finally:
        sys.stdout = old_out
        sys.stderr = old_err

    return json.dumps({
        "frames": frames,
        "totalSteps": len(frames),
        "truncated": truncated,
        "infiniteLoopDetected": infinite_loop,
        "executionTimeMs": 0,
        "error": error_info
    })
`;
