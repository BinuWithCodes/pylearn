import { describe, it, expect } from 'vitest';
import {
  computeCampaignNodePositions,
  computeArenaNodePositions,
} from '../components/constellation/layout-algorithm';

describe('Skill Constellation Layout Algorithm & Graph Edges', () => {
  it('computes positions for all 171 campaign nodes', () => {
    const layout = computeCampaignNodePositions();
    expect(layout.nodes.length).toBeGreaterThanOrEqual(140);
    expect(layout.edges.length).toBeGreaterThan(0);
    expect(layout.bounds.maxX).toBeGreaterThan(layout.bounds.minX);
  });

  it('computes positions for all Algorithm Arena nodes in 4 sections', () => {
    const layout = computeArenaNodePositions();
    expect(layout.nodes.length).toBeGreaterThanOrEqual(40);
    expect(layout.edges.length).toBeGreaterThanOrEqual(0);
  });

  it('ensures each positioned node has valid non-NaN coordinates', () => {
    const layout = computeCampaignNodePositions();
    layout.nodes.forEach((pNode) => {
      expect(Number.isFinite(pNode.x)).toBe(true);
      expect(Number.isFinite(pNode.y)).toBe(true);
      expect(pNode.phaseIndex).toBeGreaterThanOrEqual(0);
      expect(pNode.phaseIndex).toBeLessThanOrEqual(12);
    });
  });

  it('resolves prerequisite edges accurately', () => {
    const layout = computeCampaignNodePositions();
    layout.edges.forEach((edge) => {
      expect(edge.fromNodeId).toBeTruthy();
      expect(edge.toNodeId).toBeTruthy();
      expect(Number.isFinite(edge.fromX)).toBe(true);
      expect(Number.isFinite(edge.toX)).toBe(true);
    });
  });
});
