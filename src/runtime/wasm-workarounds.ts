/**
 * Pyodide 0.27.2 CDN configuration and Python bootstrap workarounds.
 * Enforces the 3 mandatory WASM ASGI & threading patches specified in AGENTS.md.
 */

export const PYODIDE_VERSION = '0.27.2';
export const PYODIDE_CDN_BASE = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;
export const PYODIDE_JS_URL = `${PYODIDE_CDN_BASE}pyodide.js`;
export const PYODIDE_MJS_URL = `${PYODIDE_CDN_BASE}pyodide.mjs`;

/**
 * Target package versions specified for M3 package pin compatibility gate.
 */
export const TARGET_PACKAGES = {
  fastapi: '0.139.0',
  pydantic: '2.10.5',
  pydantic_core: '2.27.2',
  pytest: '8.1.1',
};

/**
 * Fallback pin if PyPI's fastapi==0.139.0 pulls newer starlette/typing-inspection
 * that conflict with Pyodide 0.27.2's prebuilt pydantic_core==2.27.2 & typing-extensions==4.11.0.
 */
export const FASTAPI_COMPAT_CANDIDATES = [
  `fastapi==${TARGET_PACKAGES.fastapi}`,
  'fastapi==0.115.6',
];

/**
 * Workaround 1 & 2: Anyio thread monkeypatch & environment bootstrap.
 * In WASM Web Workers, native OS threads are unavailable.
 * anyio.to_thread.run_sync must be patched to run synchronously inline.
 */
export const PYTHON_WASM_BOOTSTRAP = `
import sys
import io

# 1. Monkeypatch anyio.to_thread.run_sync to execute inline in WASM
try:
    import anyio
    import anyio.to_thread
    async def _inline_run_sync(func, *args, abandon_on_cancel=False, cancellable=False, limiter=None):
        return func(*args)
    anyio.to_thread.run_sync = _inline_run_sync
except ImportError:
    pass

# 2. Helper harness for capturing execution with stdout/stderr redirection
def _execute_user_code(code_str, globals_dict):
    out_buf = io.StringIO()
    err_buf = io.StringIO()
    old_out = sys.stdout
    old_err = sys.stderr
    sys.stdout = out_buf
    sys.stderr = err_buf
    try:
        exec(code_str, globals_dict)
    finally:
        sys.stdout = old_out
        sys.stderr = old_err
    return out_buf.getvalue(), err_buf.getvalue()
`;

/**
 * Python AST structural checker.
 * Validates presence of required AST nodes and absence of forbidden nodes.
 */
export const PYTHON_AST_CHECKER = `
import ast
import json

def _check_ast(code_str, required_nodes, forbidden_nodes):
    try:
        tree = ast.parse(code_str)
    except SyntaxError as e:
        return json.dumps({
            "valid": False,
            "error": f"SyntaxError on line {e.lineno}: {e.msg}"
        })

    all_node_types = set()
    imports_found = set()
    calls_found = set()

    for node in ast.walk(tree):
        all_node_types.add(type(node).__name__)
        if isinstance(node, ast.Import):
            for alias in node.names:
                imports_found.add(alias.name)
        elif isinstance(node, ast.ImportFrom):
            if node.module:
                imports_found.add(node.module)
        elif isinstance(node, ast.Call):
            if isinstance(node.func, ast.Name):
                calls_found.add(node.func.id)
            elif isinstance(node.func, ast.Attribute):
                calls_found.add(node.func.attr)

    missing = []
    for req in required_nodes:
        if req.startswith("Import:") or req.startswith("ImportFrom:"):
            mod = req.split(":", 1)[1]
            if mod not in imports_found:
                missing.append(req)
        elif req.startswith("Call:"):
            fn = req.split(":", 1)[1]
            if fn not in calls_found:
                missing.append(req)
        else:
            if req not in all_node_types:
                missing.append(req)

    forbidden_found = []
    for forb in forbidden_nodes:
        if forb.startswith("Import:") or forb.startswith("ImportFrom:"):
            mod = forb.split(":", 1)[1]
            if mod in imports_found:
                forbidden_found.append(forb)
        elif forb.startswith("Call:"):
            fn = forb.split(":", 1)[1]
            if fn in calls_found:
                forbidden_found.append(forb)
        else:
            if forb in all_node_types:
                forbidden_found.append(forb)

    valid = len(missing) == 0 and len(forbidden_found) == 0
    return json.dumps({
        "valid": valid,
        "missingNodes": missing,
        "forbiddenNodesFound": forbidden_found
    })
`;

/**
 * In-worker test execution harness.
 * Executes test cases against learner code and returns structured JSON outcomes.
 */
export const PYTHON_TEST_RUNNER = `
import io
import sys
import json
import traceback

def _run_test_suite(user_code, test_code):
    out_buf = io.StringIO()
    err_buf = io.StringIO()
    old_out = sys.stdout
    old_err = sys.stderr
    sys.stdout = out_buf
    sys.stderr = err_buf

    env = {"__name__": "__main__"}
    outcomes = []
    all_passed = True

    try:
        exec(user_code, env)
    except Exception as e:
        sys.stdout = old_out
        sys.stderr = old_err
        return json.dumps({
            "error": True,
            "errorType": type(e).__name__,
            "errorMessage": str(e),
            "rawTraceback": traceback.format_exc(),
            "outcomes": [],
            "allPassed": False
        })

    # Execute test code (top-level assertions AND any def test_* / async def test_* functions)
    try:
        before_names = set(env.keys())
        exec(test_code, env)

        discovered_tests = [
            (name, fn)
            for name, fn in list(env.items())
            if name.startswith("test_") and callable(fn) and (name not in before_names or name in test_code)
        ]

        if "__test_results__" in env and isinstance(env["__test_results__"], list):
            outcomes = env["__test_results__"]
            all_passed = all(t.get("passed", False) for t in outcomes)
        elif discovered_tests:
            import inspect
            import asyncio
            for t_name, t_fn in discovered_tests:
                try:
                    if inspect.iscoroutinefunction(t_fn):
                        asyncio.run(t_fn())
                    else:
                        t_fn()
                    outcomes.append({"name": t_name, "passed": True})
                except AssertionError as ae:
                    all_passed = False
                    tb_lines = traceback.format_exc().splitlines()
                    msg = str(ae) if str(ae) else (tb_lines[-2] if len(tb_lines) >= 2 else "Assertion failed")
                    outcomes.append({"name": t_name, "passed": False, "message": msg})
                except Exception as te:
                    all_passed = False
                    outcomes.append({"name": t_name, "passed": False, "message": f"{type(te).__name__}: {te}"})
        else:
            outcomes = [{"name": "Execution & Assertions", "passed": True}]
            all_passed = True
    except AssertionError as ae:
        all_passed = False
        tb_lines = traceback.format_exc().splitlines()
        msg = str(ae) if str(ae) else (tb_lines[-2] if len(tb_lines) >= 2 else "Assertion failed")
        outcomes.append({"name": "Assertion Check", "passed": False, "message": msg})
    except Exception as e:
        all_passed = False
        outcomes.append({"name": "Test Exception", "passed": False, "message": f"{type(e).__name__}: {str(e)}"})
    finally:
        sys.stdout = old_out
        sys.stderr = old_err

    return json.dumps({
        "error": False,
        "outcomes": outcomes,
        "allPassed": all_passed,
        "stdout": out_buf.getvalue(),
        "stderr": err_buf.getvalue()
    })
`;

/**
 * Virtual /workspace/kadai MEMFS repository synchronizer.
 */
export const PYTHON_VFS_HELPERS = `
import os
import sys
import json

WORKSPACE_ROOT = "/workspace/kadai"

def _sync_kadai_vfs(files_json):
    files = json.loads(files_json)
    os.makedirs(WORKSPACE_ROOT, exist_ok=True)
    for rel_path, content in files.items():
        clean_rel = rel_path.lstrip("/").replace("..", "")
        full_path = os.path.join(WORKSPACE_ROOT, clean_rel)
        parent = os.path.dirname(full_path)
        if parent:
            os.makedirs(parent, exist_ok=True)
        with open(full_path, "w", encoding="utf-8") as fh:
            fh.write(content)
    if WORKSPACE_ROOT not in sys.path:
        sys.path.insert(0, WORKSPACE_ROOT)
    # Also add parent /workspace so 'import kadai.cli' works cleanly
    ws_parent = os.path.dirname(WORKSPACE_ROOT)
    if ws_parent not in sys.path:
        sys.path.insert(0, ws_parent)
    os.chdir(WORKSPACE_ROOT)
    return len(files)
`;

/**
 * Workaround #2 & #3 ASGI Request Dispatcher via httpx.ASGITransport + AsyncClient.
 * Never imports Starlette's thread-blocking TestClient.
 */
export const PYTHON_ASGI_RUNNER = `
import json
import time
import importlib
import traceback

async def _dispatch_asgi_request(code_str, entry_module, method, path, headers_json, body_json):
    t0 = time.perf_counter()
    try:
        # Ensure Workaround #3 holds even after late FastAPI/AnyIO import
        import anyio
        import anyio.to_thread
        async def _inline_run_sync(func, *args, abandon_on_cancel=False, cancellable=False, limiter=None):
            return func(*args)
        anyio.to_thread.run_sync = _inline_run_sync
    except Exception:
        pass

    try:
        import httpx
    except ImportError as ie:
        return json.dumps({
            "statusCode": 500,
            "headers": {},
            "bodyText": "",
            "durationMs": 0,
            "error": f"httpx not available in worker: {ie}"
        })

    app_obj = None
    try:
        if code_str and code_str.strip():
            ns = {"__name__": "__kadai_asgi__"}
            exec(compile(code_str, "<kadai_app>", "exec"), ns)
            app_obj = ns.get("app")
        elif entry_module:
            if entry_module in sys.modules:
                importlib.reload(sys.modules[entry_module])
                mod = sys.modules[entry_module]
            else:
                mod = importlib.import_module(entry_module)
            app_obj = getattr(mod, "app", None)
    except Exception as exc:
        return json.dumps({
            "statusCode": 500,
            "headers": {},
            "bodyText": "",
            "durationMs": round((time.perf_counter() - t0) * 1000, 2),
            "stderr": traceback.format_exc(),
            "error": f"{type(exc).__name__}: {exc}"
        })

    if app_obj is None:
        return json.dumps({
            "statusCode": 500,
            "headers": {},
            "bodyText": "",
            "durationMs": round((time.perf_counter() - t0) * 1000, 2),
            "error": "No FastAPI 'app' object found in code or entry module."
        })

    req_headers = json.loads(headers_json) if headers_json else {}
    req_kwargs = {"headers": req_headers}
    if body_json and body_json.strip() and method.upper() in ("POST", "PUT", "PATCH"):
        try:
            req_kwargs["json"] = json.loads(body_json)
        except Exception:
            req_kwargs["content"] = body_json

    try:
        transport = httpx.ASGITransport(app=app_obj)
        async with httpx.AsyncClient(transport=transport, base_url="http://kadai.test") as client:
            resp = await client.request(method.upper(), path, **req_kwargs)
        duration_ms = round((time.perf_counter() - t0) * 1000, 2)
        return json.dumps({
            "statusCode": resp.status_code,
            "headers": dict(resp.headers),
            "bodyText": resp.text,
            "durationMs": duration_ms,
        })
    except Exception as exc:
        return json.dumps({
            "statusCode": 500,
            "headers": {},
            "bodyText": "",
            "durationMs": round((time.perf_counter() - t0) * 1000, 2),
            "stderr": traceback.format_exc(),
            "error": f"{type(exc).__name__}: {exc}"
        })
`;

/**
 * Safe Base64 UTF-8 SQLite Query Runner (auto-seeds Kadai catalog & orders on first open).
 */
export const PYTHON_SQL_RUNNER = `
import base64
import json
import sqlite3
import time

def _ensure_kadai_seed(conn):
    cur = conn.cursor()
    existing = cur.execute("SELECT name FROM sqlite_master WHERE type='table' AND name='products'").fetchone()
    if existing:
        return
    cur.executescript("""
        CREATE TABLE products (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            category TEXT NOT NULL,
            price_paise INTEGER NOT NULL,
            stock INTEGER NOT NULL
        );
        CREATE TABLE customers (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            city TEXT NOT NULL
        );
        CREATE TABLE orders (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            customer_id INTEGER NOT NULL,
            product_id INTEGER NOT NULL,
            qty INTEGER NOT NULL,
            total_paise INTEGER NOT NULL,
            status TEXT NOT NULL,
            FOREIGN KEY (customer_id) REFERENCES customers(id),
            FOREIGN KEY (product_id) REFERENCES products(id)
        );
        INSERT INTO products (name, category, price_paise, stock) VALUES
            ('Filter Coffee 250g', 'beverages', 18000, 42),
            ('Ponni Rice 5kg', 'staples', 39000, 18),
            ('Toor Dal 1kg', 'staples', 14500, 64),
            ('Ghee 500ml', 'dairy', 34000, 27),
            ('Masala Tea 500g', 'beverages', 21000, 55);
        INSERT INTO customers (name, city) VALUES
            ('Ananya', 'Chennai'),
            ('Karthik', 'Coimbatore'),
            ('Meenakshi', 'Madurai'),
            ('Vikram', 'Trichy');
        INSERT INTO orders (customer_id, product_id, qty, total_paise, status) VALUES
            (1, 1, 2, 36000, 'PAID'),
            (1, 2, 1, 39000, 'PAID'),
            (2, 3, 3, 43500, 'PAID'),
            (3, 4, 1, 34000, 'PENDING'),
            (4, 5, 2, 42000, 'SHIPPED');
    """)
    conn.commit()

def _run_kadai_sql(sql_b64, db_path=":memory:"):
    t0 = time.perf_counter()
    sql_text = base64.b64decode(sql_b64).decode("utf-8").strip()
    conn = sqlite3.connect(db_path)
    try:
        _ensure_kadai_seed(conn)
        cur = conn.cursor()
        statements = [s.strip() for s in sql_text.split(";") if s.strip()]
        columns = []
        rows = []
        query_plan = []
        for idx, stmt in enumerate(statements):
            cur.execute(stmt)
            if idx == len(statements) - 1 and cur.description:
                columns = [desc[0] for desc in cur.description]
                rows = [list(r) for r in cur.fetchall()]
                if stmt.upper().lstrip().startswith("SELECT"):
                    plan_rows = cur.execute(f"EXPLAIN QUERY PLAN {stmt}").fetchall()
                    query_plan = [str(r[-1]) for r in plan_rows]
        conn.commit()
        return json.dumps({
            "columns": columns,
            "rows": rows,
            "queryPlan": query_plan,
            "durationMs": round((time.perf_counter() - t0) * 1000, 2)
        })
    except Exception as exc:
        return json.dumps({
            "columns": [],
            "rows": [],
            "queryPlan": [],
            "durationMs": round((time.perf_counter() - t0) * 1000, 2),
            "error": f"{type(exc).__name__}: {exc}"
        })
    finally:
        conn.close()
`;
