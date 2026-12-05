import { describe, it, expect } from 'vitest';
import {
  FASTAPI_COMPAT_CANDIDATES,
  PYTHON_ASGI_RUNNER,
  PYTHON_SQL_RUNNER,
  PYTHON_TEST_RUNNER,
  PYTHON_VFS_HELPERS,
  TARGET_PACKAGES,
} from '../runtime/wasm-workarounds';
import { INITIAL_VIRTUAL_REPO } from '../storage/adapter';

describe('U3 Pyodide Runtime, Virtual Repo & ASGI Contracts', () => {
  it('defines FastAPI compatibility candidates starting with TARGET_PACKAGES.fastapi', () => {
    expect(FASTAPI_COMPAT_CANDIDATES[0]).toBe(`fastapi==${TARGET_PACKAGES.fastapi}`);
    expect(FASTAPI_COMPAT_CANDIDATES.length).toBeGreaterThanOrEqual(2);
  });

  it('includes ASGITransport and AsyncClient without Starlette TestClient in PYTHON_ASGI_RUNNER', () => {
    expect(PYTHON_ASGI_RUNNER).toContain('httpx.ASGITransport(app=app_obj)');
    expect(PYTHON_ASGI_RUNNER).toContain('httpx.AsyncClient(');
    expect(PYTHON_ASGI_RUNNER).not.toContain('TestClient');
  });

  it('supports test_* pytest-style function discovery in PYTHON_TEST_RUNNER', () => {
    expect(PYTHON_TEST_RUNNER).toContain('name.startswith("test_")');
    expect(PYTHON_TEST_RUNNER).toContain('iscoroutinefunction');
  });

  it('includes MEMFS /workspace/kadai VFS sync and SQL runner harnesses', () => {
    expect(PYTHON_VFS_HELPERS).toContain('/workspace/kadai');
    expect(PYTHON_VFS_HELPERS).toContain('_sync_kadai_vfs');
    expect(PYTHON_SQL_RUNNER).toContain('EXPLAIN QUERY PLAN');
    expect(PYTHON_SQL_RUNNER).toContain('_run_kadai_sql');
  });

  it('ships starter CLI, FastAPI app, orders.json, and pytest files in INITIAL_VIRTUAL_REPO', () => {
    expect(INITIAL_VIRTUAL_REPO['kadai/cli.py']).toContain('def calculate_total');
    expect(INITIAL_VIRTUAL_REPO['kadai/app.py']).toContain('FastAPI(');
    expect(INITIAL_VIRTUAL_REPO['kadai/tests/test_kadai.py']).toContain('def test_calculate_total');
    expect(INITIAL_VIRTUAL_REPO['kadai/orders.json']).toContain('Filter Coffee');
  });
});
