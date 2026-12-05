import { describe, it, expect } from 'vitest';
import { EXCEPTION_CATALOG, getExceptionInfo } from '../components/diagnostics/exception-database';

describe('Exception Database Completeness', () => {
  const REQUIRED_TYPES = [
    'SyntaxError',
    'IndentationError',
    'NameError',
    'TypeError',
    'IndexError',
    'KeyError',
    'AttributeError',
    'ValueError',
    'ZeroDivisionError',
    'RecursionError',
    'FileNotFoundError',
    'ImportError',
  ];

  it('contains all 12 core exception types required by M3', () => {
    REQUIRED_TYPES.forEach((type) => {
      expect(EXCEPTION_CATALOG[type]).toBeDefined();
    });
  });

  it('ensures each exception has non-empty bilingual fields and Kadai analogies', () => {
    REQUIRED_TYPES.forEach((type) => {
      const meta = EXCEPTION_CATALOG[type];
      expect(meta.errorType).toBe(type);
      expect(meta.headline.en.length).toBeGreaterThan(10);
      expect(meta.headline.ta.length).toBeGreaterThan(10);
      expect(meta.explanation.en.length).toBeGreaterThan(10);
      expect(meta.explanation.ta.length).toBeGreaterThan(10);
      expect(meta.analogy.en.length).toBeGreaterThan(10);
      expect(meta.analogy.ta.length).toBeGreaterThan(10);
      expect(meta.fixSuggestion.en.length).toBeGreaterThan(10);
      expect(meta.fixSuggestion.ta.length).toBeGreaterThan(10);
      expect(meta.pictorialCue.length).toBeGreaterThan(5);
    });
  });

  it('provides a safe default fallback for unknown exceptions', () => {
    const unknown = getExceptionInfo('CustomDatabaseError');
    expect(unknown.errorType).toBe('CustomDatabaseError');
    expect(unknown.headline.en).toBeDefined();
    expect(unknown.analogy.en).toContain('Kadai');
  });
});
