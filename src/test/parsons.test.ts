import { describe, it, expect } from 'vitest';
import { getConceptNode } from '../content/nodes';

describe('Parsons Puzzle Configuration & Indentation Rules', () => {
  it('loads valid Parsons config for p1-mutable-defaults', () => {
    const node = getConceptNode('p1-mutable-defaults');
    expect(node).not.toBeNull();
    expect(node?.parsons.canonicalOrder.length).toBe(5);
    expect(node?.parsons.scrambledBlocks.length).toBe(5);
  });

  it('enforces required indentation levels on Python blocks', () => {
    const node = getConceptNode('p1-mutable-defaults');
    const requiredIndents = node?.parsons.requiredIndents;

    expect(requiredIndents).toBeDefined();
    // b1: def add_to_cart -> 0 indents
    expect(requiredIndents?.['b1']).toBe(0);
    // b2: if cart is None: -> 1 indent
    expect(requiredIndents?.['b2']).toBe(1);
    // b3: cart = [] -> 2 indents
    expect(requiredIndents?.['b3']).toBe(2);
  });

  it('ensures all canonical block IDs exist in scrambled blocks', () => {
    const node = getConceptNode('p0-terminal-basics');
    const scrambledIds = node?.parsons.scrambledBlocks.map((b) => b.id);
    node?.parsons.canonicalOrder.forEach((id) => {
      expect(scrambledIds).toContain(id);
    });
  });
});
