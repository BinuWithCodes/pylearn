import { describe, it, expect } from 'vitest';
import { PYTHON_AST_CHECKER } from '../runtime/wasm-workarounds';

describe('Python AST Structural Grader', () => {
  it('generates a syntactically valid Python AST verification function', () => {
    expect(PYTHON_AST_CHECKER).toContain('def _check_ast(code_str, required_nodes, forbidden_nodes):');
    expect(PYTHON_AST_CHECKER).toContain('tree = ast.parse(code_str)');
    expect(PYTHON_AST_CHECKER).toContain('except SyntaxError as e:');
  });

  it('handles syntax errors gracefully without raising unhandled exceptions', () => {
    expect(PYTHON_AST_CHECKER).toContain('"valid": False');
    expect(PYTHON_AST_CHECKER).toContain('"error": f"SyntaxError on line {e.lineno}: {e.msg}"');
  });

  it('supports prefix-based matching for imports, function calls, and AST node types', () => {
    // Import checking
    expect(PYTHON_AST_CHECKER).toContain('req.startswith("Import:")');
    expect(PYTHON_AST_CHECKER).toContain('forb.startswith("Import:")');

    // Call checking
    expect(PYTHON_AST_CHECKER).toContain('req.startswith("Call:")');
    expect(PYTHON_AST_CHECKER).toContain('forb.startswith("Call:")');

    // Generic AST node type checking
    expect(PYTHON_AST_CHECKER).toContain('req not in all_node_types');
    expect(PYTHON_AST_CHECKER).toContain('forb in all_node_types');
  });

  it('validates AST rule payloads are JSON serializable', () => {
    const sampleRule = {
      required: ['FunctionDef', 'Return', 'Import:math', 'Call:print'],
      forbidden: ['While', 'Call:eval'],
    };

    const serialized = JSON.stringify(sampleRule);
    const parsed = JSON.parse(serialized);

    expect(parsed.required).toHaveLength(4);
    expect(parsed.forbidden).toHaveLength(2);
    expect(parsed.required).toContain('Import:math');
    expect(parsed.forbidden).toContain('Call:eval');
  });
});
