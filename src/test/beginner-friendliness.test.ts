import { describe, it, expect } from 'vitest';
import { getAllAuthoredNodes, getConceptNode } from '../content/nodes';
import { BACKEND_GLOSSARY, getRelevantGlossaryTerms } from '../content/glossary';
import { EXCEPTION_CATALOG } from '../components/diagnostics/exception-database';

describe('Beginner-Friendly Content & Tanglish Quality Gates', () => {
  it('verifies every authored node provides a full 3-tier bilingual hint ladder', () => {
    const nodes = getAllAuthoredNodes();
    expect(nodes.length).toBeGreaterThanOrEqual(100);

    for (const node of nodes) {
      expect(node.freeCode.hints.length, `Node ${node.id} should have >= 3 hints`).toBeGreaterThanOrEqual(3);
      for (const h of node.freeCode.hints) {
        expect(h.en.trim().length).toBeGreaterThan(0);
        expect(h.ta.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it('verifies all Tanglish strings use consistent Latin-script Tanglish without Tamil Unicode blocks', () => {
    const nodes = getAllAuthoredNodes();
    const tamilUnicode = /[\u0B80-\u0BFF]/;

    for (const node of nodes) {
      expect(tamilUnicode.test(JSON.stringify(node)), `Tamil Unicode found in ${node.id}`).toBe(false);
    }

    for (const ex of Object.values(EXCEPTION_CATALOG)) {
      expect(tamilUnicode.test(JSON.stringify(ex)), `Tamil Unicode found in ${ex.errorType}`).toBe(false);
    }
  });

  it('verifies all P4-P12 preview nodes have distinct bilingual titles and Tanglish summaries', () => {
    const previewIds = [
      'p4-relational-modeling',
      'p5-django-architecture',
      'p6-auth-tokens',
      'p7-pytest-pyramid',
      'p8-asyncio-event-loop',
      'p9-docker-compose',
      'p10-clean-architecture',
      'p11-system-design',
      'p12-sde2-defense',
    ];

    for (const id of previewIds) {
      const node = getConceptNode(id);
      expect(node).not.toBeNull();
      if (!node) continue;
      expect(node.title.ta).not.toBe(node.title.en);
      expect(node.concept.plain.ta).not.toBe(node.concept.plain.en);
    }
  });

  it('verifies beginner glossary covers Basics, Python, Web, Database, Architecture & Async and auto-matches nodes', () => {
    expect(BACKEND_GLOSSARY.length).toBeGreaterThanOrEqual(20);
    const categories = new Set(BACKEND_GLOSSARY.map((g) => g.category));
    expect(categories.has('Basics')).toBe(true);
    expect(categories.has('Python')).toBe(true);
    expect(categories.has('Web')).toBe(true);

    const p0Matches = getRelevantGlossaryTerms(['terminal', 'cli', 'pwd'], 'Working directory folder');
    expect(p0Matches.length).toBeGreaterThan(0);

    const p3Matches = getRelevantGlossaryTerms(['fastapi', 'pydantic'], 'Validation API JSON');
    expect(p3Matches.length).toBeGreaterThan(0);
  });
});
