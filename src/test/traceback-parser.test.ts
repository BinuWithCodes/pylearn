import { describe, it, expect } from 'vitest';
import { parseTraceback, demystify } from '../components/diagnostics/traceback-parser';

describe('Traceback Parser', () => {
  it('parses a standard single-frame Python IndexError', () => {
    const raw = `Traceback (most recent call last):
  File "<exec>", line 5, in <module>
    item = cart[10]
IndexError: list index out of range`;

    const parsed = parseTraceback(raw);
    expect(parsed.errorType).toBe('IndexError');
    expect(parsed.errorMessage).toBe('list index out of range');
    expect(parsed.lineNumber).toBe(5);
    expect(parsed.frames.length).toBe(1);
    expect(parsed.frames[0].codeLine).toBe('item = cart[10]');
  });

  it('parses a multi-frame call stack with nested function calls', () => {
    const raw = `Traceback (most recent call last):
  File "<exec>", line 8, in <module>
    process_order()
  File "<exec>", line 4, in process_order
    calculate_tax()
  File "<exec>", line 2, in calculate_tax
    1 / 0
ZeroDivisionError: division by zero`;

    const parsed = parseTraceback(raw);
    expect(parsed.errorType).toBe('ZeroDivisionError');
    expect(parsed.errorMessage).toBe('division by zero');
    expect(parsed.lineNumber).toBe(2);
    expect(parsed.frames.length).toBe(3);
    expect(parsed.frames[2].functionName).toBe('calculate_tax');
  });

  it('parses a SyntaxError with caret indicator', () => {
    const raw = `  File "<exec>", line 3
    def calculate(total
                       ^
SyntaxError: '(' was never closed`;

    const parsed = parseTraceback(raw);
    expect(parsed.errorType).toBe('SyntaxError');
    expect(parsed.lineNumber).toBe(3);
  });

  it('parses KeyError with missing key string', () => {
    const raw = `Traceback (most recent call last):
  File "<exec>", line 7, in <module>
    val = inventory['spices']
KeyError: 'spices'`;

    const parsed = parseTraceback(raw);
    expect(parsed.errorType).toBe('KeyError');
    expect(parsed.errorMessage).toBe("'spices'");
    expect(parsed.lineNumber).toBe(7);
  });

  it('handles empty or malformed strings gracefully without throwing', () => {
    const parsed = parseTraceback('');
    expect(parsed.errorType).toBe('RuntimeError');
    expect(parsed.frames).toEqual([]);
  });

  it('demystifies an error into bilingual headlines and Kadai analogies', () => {
    const raw = `Traceback (most recent call last):
  File "<exec>", line 12, in <module>
    print(unknown_var)
NameError: name 'unknown_var' is not defined`;

    const parsed = parseTraceback(raw);
    const demystified = demystify(parsed);

    expect(demystified.meta.errorType).toBe('NameError');
    expect(demystified.headline.en).toContain('Line 12');
    expect(demystified.headline.ta).toContain('Line 12');
    expect(demystified.analogy.en).toContain('Kadai');
    expect(demystified.analogy.ta).toContain('Kadai');
    expect(demystified.pictorialCue).toBeDefined();
  });
});
