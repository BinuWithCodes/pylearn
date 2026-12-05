import { describe, it, expect } from 'vitest';
import { getConceptNode, getAllAuthoredNodes } from '../content/nodes';

describe('Phase 0 & Phase 1 Deep Campaign Content', () => {
  it('loads all authored nodes from registry', () => {
    const nodes = getAllAuthoredNodes();
    expect(nodes.length).toBeGreaterThanOrEqual(6);
  });

  it('validates Phase 0 nodes have full 8-step learning loop content', () => {
    const p0NodeIds = ['p0-terminal-basics', 'p0-git-commits', 'p0-venvs'];
    for (const id of p0NodeIds) {
      const node = getConceptNode(id);
      expect(node, `Node ${id} should exist`).toBeDefined();
      expect(node?.phase).toBe('P0');
      expect(node?.playFirstHook).toBeDefined();
      expect(node?.concept.plain.en).toBeDefined();
      expect(node?.concept.tanglishCard.ta).toBeDefined();
      expect(node?.predictOutput.options.length).toBeGreaterThanOrEqual(2);
      expect(node?.predictOutput.feedback.ta).toBeDefined();
      expect(node?.workedExample.steps.length).toBeGreaterThan(0);
      expect(node?.parsons.canonicalOrder.length).toBe(node?.parsons.scrambledBlocks.length);
      expect(node?.gap.blanks.length).toBeGreaterThan(0);
      expect(node?.freeCode.hints.length).toBeGreaterThan(0);
      expect(node?.explainItBack.rubricModelAnswer.en).toBeDefined();
      expect(node?.explainItBack.keyPoints.length).toBeGreaterThan(0);
      expect(node?.masteryCheck.passMark).toBeGreaterThanOrEqual(0.85);
      expect(node?.fsrsCard.front.en).toBeDefined();
      expect(node?.notYet.altExplanation.ta).toBeDefined();
    }
  });

  it('validates Phase 1 nodes have full 8-step learning loop content', () => {
    const p1NodeIds = ['p1-variables-references', 'p1-mutable-defaults', 'p1-dicts-sets'];
    for (const id of p1NodeIds) {
      const node = getConceptNode(id);
      expect(node, `Node ${id} should exist`).toBeDefined();
      expect(node?.phase).toBe('P1');
      expect(node?.kadaiTieIn).toBeDefined();
      expect(node?.concept.analogy.en).toBeDefined();
      expect(node?.predictOutput.options[node.predictOutput.answer]).toBeDefined();
      expect(node?.parsons.canonicalOrder.length).toBeGreaterThan(0);
      expect(node?.gap.starterCode).toBeDefined();
      expect(node?.freeCode.solution).toBeDefined();
      expect(node?.masteryCheck.passMark).toBeGreaterThanOrEqual(0.85);
      expect(node?.fsrsCard.back.en).toBeDefined();
    }
  });
});
