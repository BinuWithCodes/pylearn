/// <reference lib="webworker" />

import type {
  WorkerRequest,
  WorkerResponse,
  InitSuccess,
  InitError,
  RunResult,
  RunError,
  TestResults,
  AstResult,
  TraceResponse,
  TraceResult,
} from './types';
import {
  PYODIDE_CDN_BASE,
  PYODIDE_MJS_URL,
  FASTAPI_COMPAT_CANDIDATES,
  PYTHON_WASM_BOOTSTRAP,
  PYTHON_AST_CHECKER,
  PYTHON_TEST_RUNNER,
  PYTHON_VFS_HELPERS,
  PYTHON_ASGI_RUNNER,
  PYTHON_SQL_RUNNER,
} from './wasm-workarounds';
import { PYTHON_TRACER_HARNESS } from './tracer-harness';

// Pyodide dynamic interface
interface PyodideInterface {
  runPythonAsync: (code: string) => Promise<unknown>;
  runPython: (code: string) => unknown;
  loadPackage: (names: string | string[]) => Promise<void>;
  globals: {
    get: (name: string) => unknown;
    set: (name: string, value: unknown) => void;
  };
  version: string;
}

let pyodideInstance: PyodideInterface | null = null;
let isInitializing = false;
let backendPackagesPromise: Promise<string> | null = null;
let installedFastapiVersion = '';

function codeNeedsBackendPackages(code: string): boolean {
  return /\b(fastapi|pydantic|httpx|pytest|starlette)\b/.test(code);
}

async function ensureBackendPackages(py: PyodideInterface): Promise<string> {
  if (installedFastapiVersion) return installedFastapiVersion;
  if (backendPackagesPromise) return backendPackagesPromise;

  backendPackagesPromise = (async () => {
    // Load prebuilt Pyodide wheels WITHOUT Pyodide's legacy 'pydantic' wrapper (which pins typing-extensions==4.11.0).
    // pydantic_core==2.27.2 (WASM), httpx==0.28.1, and pytest==8.1.1 have zero conflict with newer typing-extensions.
    await py.loadPackage(['micropip', 'ssl', 'sqlite3', 'pydantic_core', 'httpx', 'pytest']);
    py.globals.set('__fastapi_candidates__', JSON.stringify(FASTAPI_COMPAT_CANDIDATES));
    const resolvedVersion = (await py.runPythonAsync(`
import importlib
import json
import sys
import micropip

# Step 1: Install latest PyPI typing-extensions (>=4.15.0, includes 'sentinel') BEFORE pydantic,
# so Pyodide's locked pydantic wrapper never pulls stale typing-extensions==4.11.0.
await micropip.install(["typing-extensions>=4.15.0", "annotated-types>=0.6.0"])

# Step 2: Install pydantic==2.10.5 with deps=False (pydantic_core==2.27.2 WASM is already loaded).
await micropip.install("pydantic==2.10.5", deps=False)

_candidates = json.loads(__fastapi_candidates__)
_resolved = ""
_errors = []
for _pkg in _candidates:
    try:
        for _fm in [k for k in sys.modules if k == "fastapi" or k.startswith("fastapi.") or k == "starlette" or k.startswith("starlette.")]:
            sys.modules.pop(_fm, None)
        await micropip.install(_pkg)
        importlib.invalidate_caches()
        import fastapi
        _resolved = getattr(fastapi, "__version__", _pkg)
        break
    except Exception as _exc:
        _errors.append(f"{_pkg}: {_exc}")
        for _cleanup in ("fastapi", "starlette", "typing-inspection", "annotated-doc"):
            try:
                micropip.uninstall(_cleanup)
            except Exception:
                pass

if not _resolved:
    raise RuntimeError("Failed to install FastAPI via micropip: " + " | ".join(_errors))

_resolved
`)) as string;

    await py.runPythonAsync(PYTHON_WASM_BOOTSTRAP);
    await py.runPythonAsync(PYTHON_ASGI_RUNNER);
    installedFastapiVersion = resolvedVersion;
    return resolvedVersion;
  })();

  try {
    return await backendPackagesPromise;
  } catch (e) {
    backendPackagesPromise = null;
    throw e;
  }
}

async function getOrInitPyodide(packages?: string[]): Promise<PyodideInterface> {
  if (pyodideInstance) {
    if (packages && packages.length > 0) {
      await pyodideInstance.loadPackage(packages);
    }
    return pyodideInstance;
  }

  if (isInitializing) {
    // Wait for in-flight init
    while (isInitializing) {
      await new Promise((r) => setTimeout(r, 50));
    }
    if (pyodideInstance) return pyodideInstance;
  }

  isInitializing = true;
  try {
    // 1. Fetch & load Pyodide ESM module from CDN (compatible with ES module Web Workers)
    const pyodideModule = await import(/* @vite-ignore */ PYODIDE_MJS_URL);
    const pyodide = await pyodideModule.loadPyodide({
      indexURL: PYODIDE_CDN_BASE,
    });

    // 3. Mandatory Workaround #1: Preload SSL & sqlite3 packages before imports
    try {
      await pyodide.loadPackage(['ssl', 'sqlite3']);
    } catch (e) {
      console.warn('Pyodide package preload warning:', e);
    }

    // 4. Inject WASM environment workarounds & harnesses
    await pyodide.runPythonAsync(PYTHON_WASM_BOOTSTRAP);
    await pyodide.runPythonAsync(PYTHON_AST_CHECKER);
    await pyodide.runPythonAsync(PYTHON_TEST_RUNNER);
    await pyodide.runPythonAsync(PYTHON_VFS_HELPERS);
    await pyodide.runPythonAsync(PYTHON_SQL_RUNNER);
    await pyodide.runPythonAsync(PYTHON_TRACER_HARNESS);

    // 5. Load any extra requested packages
    if (packages && packages.length > 0) {
      await pyodide.loadPackage(packages);
    }

    pyodideInstance = pyodide;
    return pyodide;
  } finally {
    isInitializing = false;
  }
}

self.onmessage = async (event: MessageEvent<WorkerRequest>) => {
  const req = event.data;
  if (!req || !req.id) return;

  const post = (resp: WorkerResponse) => {
    self.postMessage(resp);
  };

  try {
    switch (req.type) {
      case 'INIT': {
        const py = await getOrInitPyodide(req.packages);
        const pyVer = (await py.runPythonAsync('import sys; sys.version')) as string;
        post({
          id: req.id,
          type: 'INIT_SUCCESS',
          pyodideVersion: py.version,
          pythonVersion: pyVer,
        } as InitSuccess);
        break;
      }

      case 'RUN_CODE': {
        const py = await getOrInitPyodide();
        if (codeNeedsBackendPackages(req.code)) {
          await ensureBackendPackages(py);
        }
        const start = performance.now();

        // Prepare execution harness
        py.globals.set('__user_code_input__', req.code);

        const runnerScript = `
import json
import traceback

_env = {"__name__": "__main__"}
_out, _err = _execute_user_code(__user_code_input__, _env)

json.dumps({
    "stdout": _out,
    "stderr": _err,
})
`;

        try {
          const rawResult = (await py.runPythonAsync(runnerScript)) as string;
          const parsed = JSON.parse(rawResult);
          const executionTimeMs = Math.round(performance.now() - start);

          post({
            id: req.id,
            type: 'RUN_RESULT',
            stdout: parsed.stdout ?? '',
            stderr: parsed.stderr ?? '',
            executionTimeMs,
          } as RunResult);
        } catch (err: unknown) {
          const errString = String(err);
          // Extract line number if present in error message or traceback
          const lineMatch = errString.match(/line (\d+)/i);
          const lineNumber = lineMatch ? parseInt(lineMatch[1], 10) : undefined;
          const typeMatch = errString.match(/([A-Z][a-zA-Z0-9_]*Error):/);
          const errorType = typeMatch ? typeMatch[1] : 'RuntimeError';

          post({
            id: req.id,
            type: 'RUN_ERROR',
            errorType,
            errorMessage: errString,
            rawTraceback: errString,
            lineNumber,
          } as RunError);
        }
        break;
      }

      case 'RUN_TESTS': {
        const py = await getOrInitPyodide();
        if (
          codeNeedsBackendPackages(req.userCode) ||
          codeNeedsBackendPackages(req.visibleTestCode) ||
          (req.hiddenTestCode && codeNeedsBackendPackages(req.hiddenTestCode))
        ) {
          await ensureBackendPackages(py);
        }
        py.globals.set('__test_user_code__', req.userCode);
        py.globals.set('__test_visible_code__', req.visibleTestCode);

        // Run visible tests
        const visibleScript = `_run_test_suite(__test_user_code__, __test_visible_code__)`;
        const visibleRaw = (await py.runPythonAsync(visibleScript)) as string;
        const visibleRes = JSON.parse(visibleRaw);

        if (visibleRes.error) {
          post({
            id: req.id,
            type: 'RUN_ERROR',
            errorType: visibleRes.errorType ?? 'Error',
            errorMessage: visibleRes.errorMessage ?? 'Test execution error',
            rawTraceback: visibleRes.rawTraceback ?? '',
          } as RunError);
          return;
        }

        let hiddenRes: { outcomes?: Array<{ name: string; passed: boolean; message?: string }>; allPassed?: boolean } | null = null;
        if (req.hiddenTestCode && req.hiddenTestCode.trim().length > 0) {
          py.globals.set('__test_hidden_code__', req.hiddenTestCode);
          const hiddenScript = `_run_test_suite(__test_user_code__, __test_hidden_code__)`;
          const hiddenRaw = (await py.runPythonAsync(hiddenScript)) as string;
          hiddenRes = JSON.parse(hiddenRaw);
        }

        const visibleOutcomes = visibleRes.outcomes ?? [];
        const hiddenOutcomes = hiddenRes?.outcomes ?? [];
        const allVisiblePassed = visibleRes.allPassed ?? false;
        const allHiddenPassed = hiddenRes ? (hiddenRes.allPassed ?? false) : true;
        const allPassed = allVisiblePassed && allHiddenPassed;

        const totalTests = visibleOutcomes.length + hiddenOutcomes.length;
        const passedTests =
          visibleOutcomes.filter((t: { passed: boolean }) => t.passed).length +
          hiddenOutcomes.filter((t: { passed: boolean }) => t.passed).length;
        const score = totalTests > 0 ? passedTests / totalTests : allPassed ? 1.0 : 0.0;

        post({
          id: req.id,
          type: 'TEST_RESULTS',
          visibleTests: visibleOutcomes,
          hiddenTests: hiddenOutcomes,
          allPassed,
          score,
          stdout: visibleRes.stdout,
          stderr: visibleRes.stderr,
        } as TestResults);
        break;
      }

      case 'CHECK_AST': {
        const py = await getOrInitPyodide();
        py.globals.set('__ast_code__', req.code);
        py.globals.set('__ast_req__', req.requiredNodes ?? []);
        py.globals.set('__ast_forb__', req.forbiddenNodes ?? []);

        const astScript = `_check_ast(__ast_code__, __ast_req__, __ast_forb__)`;
        const astRaw = (await py.runPythonAsync(astScript)) as string;
        const astRes = JSON.parse(astRaw);

        post({
          id: req.id,
          type: 'AST_RESULT',
          valid: astRes.valid,
          missingNodes: astRes.missingNodes,
          forbiddenNodesFound: astRes.forbiddenNodesFound,
          error: astRes.error,
        } as AstResult);
        break;
      }

      case 'TRACE_CODE': {
        const py = await getOrInitPyodide();
        const start = performance.now();
        py.globals.set('__trace_code__', req.code);
        py.globals.set('__trace_max_steps__', req.maxSteps ?? 1000);

        const traceScript = `_trace_python_execution(__trace_code__, __trace_max_steps__)`;
        const traceRaw = (await py.runPythonAsync(traceScript)) as string;
        const duration = Math.round(performance.now() - start);
        const traceRes: TraceResult = JSON.parse(traceRaw);
        traceRes.executionTimeMs = duration;

        post({
          id: req.id,
          type: 'TRACE_RESULT',
          result: traceRes,
        } as TraceResponse);
        break;
      }

      case 'BENCHMARK_COMPLEXITY': {
        const py = await getOrInitPyodide();
        py.globals.set('__bench_code__', req.code);
        py.globals.set('__bench_func__', req.funcName);
        py.globals.set('__bench_sizes__', JSON.stringify(req.sizes));

        const benchScript = `
import json, sys, time

def __run_benchmark():
    ns = {}
    try:
        exec(compile(__bench_code__, '<benchmark>', 'exec'), ns)
    except Exception as e:
        return json.dumps({'points': [], 'error': f'{type(e).__name__}: {e}'})

    fn = ns.get(__bench_func__)
    if not callable(fn):
        return json.dumps({'points': [], 'error': f'Function "{__bench_func__}" not found or not callable.'})

    sizes = json.loads(__bench_sizes__)
    points = []
    for n in sizes:
        steps = 0
        def __counter(frame, event, arg):
            nonlocal steps
            if event in ('line', 'call'):
                steps += 1
                if steps > 50000:
                    raise RuntimeError('Step cap (50,000) exceeded for complexity benchmark')
            return __counter

        data = list(range(int(n)))
        t0 = time.perf_counter()
        old_trace = sys.gettrace()
        try:
            sys.settrace(__counter)
            fn(data)
        except Exception as e:
            sys.settrace(old_trace)
            return json.dumps({'points': points, 'error': f'At n={n}: {type(e).__name__}: {e}'})
        finally:
            sys.settrace(old_trace)
        ms = round((time.perf_counter() - t0) * 1000, 3)
        points.append({'n': int(n), 'steps': steps, 'ms': ms})
    return json.dumps({'points': points})

__run_benchmark()
`;
        const benchRaw = (await py.runPythonAsync(benchScript)) as string;
        const parsed = JSON.parse(benchRaw) as {
          points: Array<{ n: number; steps: number; ms: number }>;
          error?: string;
        };
        post({
          id: req.id,
          type: 'BENCHMARK_RESULT',
          points: parsed.points,
          error: parsed.error,
        });
        break;
      }

      case 'SYNC_VFS': {
        const py = await getOrInitPyodide();
        py.globals.set('__vfs_files_json__', JSON.stringify(req.files));
        const fileCount = Number(await py.runPythonAsync('_sync_kadai_vfs(__vfs_files_json__)'));
        post({
          id: req.id,
          type: 'SYNC_VFS_RESULT',
          fileCount,
        });
        break;
      }

      case 'RUN_ASGI_REQUEST': {
        const py = await getOrInitPyodide();
        const fastapiVersion = await ensureBackendPackages(py);
        py.globals.set('__asgi_code__', req.code ?? '');
        py.globals.set('__asgi_module__', req.entryModule ?? '');
        py.globals.set('__asgi_method__', req.method);
        py.globals.set('__asgi_path__', req.path);
        py.globals.set('__asgi_headers__', JSON.stringify(req.headers ?? {}));
        py.globals.set('__asgi_body__', req.bodyJson ?? '');

        const rawAsgi = (await py.runPythonAsync(
          'await _dispatch_asgi_request(__asgi_code__, __asgi_module__, __asgi_method__, __asgi_path__, __asgi_headers__, __asgi_body__)'
        )) as string;
        const parsedAsgi = JSON.parse(rawAsgi) as {
          statusCode: number;
          headers: Record<string, string>;
          bodyText: string;
          durationMs: number;
          stderr?: string;
          error?: string;
        };
        post({
          id: req.id,
          type: 'ASGI_RESULT',
          statusCode: parsedAsgi.statusCode,
          headers: parsedAsgi.headers,
          bodyText: parsedAsgi.bodyText,
          durationMs: parsedAsgi.durationMs,
          installedFastapiVersion: fastapiVersion,
          stderr: parsedAsgi.stderr,
          error: parsedAsgi.error,
        });
        break;
      }

      case 'RUN_SQL': {
        const py = await getOrInitPyodide();
        const b64 = btoa(unescape(encodeURIComponent(req.sql)));
        py.globals.set('__sql_b64__', b64);
        py.globals.set('__sql_db__', req.dbPath ?? ':memory:');
        const rawSql = (await py.runPythonAsync('_run_kadai_sql(__sql_b64__, __sql_db__)')) as string;
        const parsedSql = JSON.parse(rawSql) as {
          columns: string[];
          rows: unknown[][];
          queryPlan: string[];
          durationMs: number;
          error?: string;
        };
        post({
          id: req.id,
          type: 'SQL_RESULT',
          columns: parsedSql.columns,
          rows: parsedSql.rows,
          queryPlan: parsedSql.queryPlan,
          durationMs: parsedSql.durationMs,
          error: parsedSql.error,
        });
        break;
      }
    }
  } catch (err: unknown) {
    post({
      id: req.id,
      type: 'INIT_ERROR',
      error: String(err),
    } as InitError);
  }
};
