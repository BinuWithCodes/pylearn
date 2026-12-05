import { describe, it, expect } from 'vitest';
import {
  PYODIDE_VERSION,
  PYODIDE_CDN_BASE,
  PYODIDE_JS_URL,
  TARGET_PACKAGES,
  PYTHON_WASM_BOOTSTRAP,
  PYTHON_AST_CHECKER,
  PYTHON_TEST_RUNNER,
} from '../runtime/wasm-workarounds';

describe('Pyodide WASM Configuration & Workarounds', () => {
  it('pins Pyodide to exactly version 0.27.2', () => {
    expect(PYODIDE_VERSION).toBe('0.27.2');
    expect(PYODIDE_CDN_BASE).toContain('/v0.27.2/full/');
    expect(PYODIDE_JS_URL).toBe('https://cdn.jsdelivr.net/pyodide/v0.27.2/full/pyodide.js');
  });

  it('declares exact package version pins for FastAPI stack', () => {
    expect(TARGET_PACKAGES.fastapi).toBe('0.139.0');
    expect(TARGET_PACKAGES.pydantic).toBe('2.10.5');
    expect(TARGET_PACKAGES.pydantic_core).toBe('2.27.2');
    expect(TARGET_PACKAGES.pytest).toBe('8.1.1');
  });

  it('includes mandatory anyio.to_thread.run_sync inline patch in bootstrap', () => {
    expect(PYTHON_WASM_BOOTSTRAP).toContain('anyio.to_thread');
    expect(PYTHON_WASM_BOOTSTRAP).toContain('_inline_run_sync');
    expect(PYTHON_WASM_BOOTSTRAP).toContain('anyio.to_thread.run_sync = _inline_run_sync');
  });

  it('includes stdout and stderr capture harness in bootstrap', () => {
    expect(PYTHON_WASM_BOOTSTRAP).toContain('io.StringIO()');
    expect(PYTHON_WASM_BOOTSTRAP).toContain('sys.stdout');
    expect(PYTHON_WASM_BOOTSTRAP).toContain('def _execute_user_code');
  });

  it('defines Python AST checker with import and call inspection', () => {
    expect(PYTHON_AST_CHECKER).toContain('import ast');
    expect(PYTHON_AST_CHECKER).toContain('def _check_ast');
    expect(PYTHON_AST_CHECKER).toContain('ast.walk(tree)');
    expect(PYTHON_AST_CHECKER).toContain('ast.Import');
    expect(PYTHON_AST_CHECKER).toContain('ast.Call');
    expect(PYTHON_AST_CHECKER).toContain('"missingNodes"');
    expect(PYTHON_AST_CHECKER).toContain('"forbiddenNodesFound"');
  });

  it('defines Python test runner with structured outcomes and exception parsing', () => {
    expect(PYTHON_TEST_RUNNER).toContain('def _run_test_suite');
    expect(PYTHON_TEST_RUNNER).toContain('__test_results__');
    expect(PYTHON_TEST_RUNNER).toContain('AssertionError');
    expect(PYTHON_TEST_RUNNER).toContain('allPassed');
  });
});
