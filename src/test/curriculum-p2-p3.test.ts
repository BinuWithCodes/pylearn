import { describe, it, expect } from 'vitest';
import { getConceptNode, getAllAuthoredNodes } from '../content/nodes';

describe('Phase 2, Phase 3 & SDE-2 Roadmap Integrity', () => {
  it('loads authored nodes spanning campaign and algorithm arena', () => {
    const nodes = getAllAuthoredNodes();
    expect(nodes.length).toBeGreaterThanOrEqual(18);
  });

  it('validates Phase 2 Web Works nodes have complete 8-step loops', () => {
    const p2NodeIds = ['p2-dns-resolution', 'p2-http-anatomy'];
    for (const id of p2NodeIds) {
      const node = getConceptNode(id);
      expect(node, `Node ${id} must exist`).toBeDefined();
      expect(node?.phase).toBe('P2');
      expect(node?.concept.plain.en).toBeDefined();
      expect(node?.predictOutput.options.length).toBeGreaterThanOrEqual(2);
      expect(node?.workedExample.steps.length).toBeGreaterThan(0);
      expect(node?.parsons.canonicalOrder.length).toBeGreaterThan(0);
      expect(node?.masteryCheck.passMark).toBeGreaterThanOrEqual(0.85);
      expect(node?.fsrsCard.front.en).toBeDefined();
    }
  });

  it('validates Phase 3 FastAPI Core nodes have complete 8-step loops', () => {
    const p3NodeIds = ['p3-fastapi-params', 'p3-fastapi-di'];
    for (const id of p3NodeIds) {
      const node = getConceptNode(id);
      expect(node, `Node ${id} must exist`).toBeDefined();
      expect(node?.phase).toBe('P3');
      expect(node?.tags).toContain('fastapi');
      expect(node?.predictOutput.feedback.en).toBeDefined();
      expect(node?.parsons.scrambledBlocks.length).toBeGreaterThan(0);
      expect(node?.masteryCheck.passMark).toBeGreaterThanOrEqual(0.85);
    }
  });

  it('validates Algorithm Arena DSA nodes', () => {
    const algoNode = getConceptNode('algo-two-sum');
    expect(algoNode).toBeDefined();
    expect(algoNode?.track).toBe('algorithm-arena');
    expect(algoNode?.tags).toContain('dsa');
  });

  it('validates P4 through P12 preview nodes provide zero broken links', () => {
    const previewPhases = ['P4', 'P5', 'P6', 'P7', 'P8', 'P9', 'P10', 'P11', 'P12'];
    const previewNodeIds = [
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

    previewNodeIds.forEach((id, index) => {
      const node = getConceptNode(id);
      expect(node, `Preview node ${id} must exist`).toBeDefined();
      expect(node?.phase).toBe(previewPhases[index]);
      expect(node?.concept.plain.en).toBeDefined();
      expect(node?.masteryCheck.passMark).toBe(0.85);
    });
  });
});
