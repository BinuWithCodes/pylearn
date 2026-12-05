import { curriculumMap } from '../../content/curriculum-map';
import type { SkillNodeDef } from '../../content/types';

export interface PositionedNode {
  node: SkillNodeDef;
  x: number;
  y: number;
  phaseIndex: number;
}

export interface EdgeConnection {
  fromNodeId: string;
  toNodeId: string;
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
}

/**
 * Computes 2D procedural coordinates for all campaign nodes arranged in a compounding cosmic spiral.
 */
export function computeCampaignNodePositions(): {
  nodes: PositionedNode[];
  edges: EdgeConnection[];
  bounds: { minX: number; maxX: number; minY: number; maxY: number };
} {
  const positionedNodes: PositionedNode[] = [];
  const nodeMap = new Map<string, PositionedNode>();

  let minX = 0;
  let maxX = 0;
  let minY = 0;
  let maxY = 0;

  curriculumMap.phases.forEach((phase, phaseIdx) => {
    const clusterCenterX = phaseIdx * 450 + 150;
    const clusterCenterY = 350 + Math.sin(phaseIdx * 0.9) * 120;

    const count = phase.nodes.length;
    phase.nodes.forEach((node, nodeIdx) => {
      const angle = (nodeIdx / (count || 1)) * Math.PI * 2 + (phaseIdx * 0.5);
      const radius = 60 + (nodeIdx % 3) * 35;

      const x = Math.round(clusterCenterX + Math.cos(angle) * radius);
      const y = Math.round(clusterCenterY + Math.sin(angle) * radius);

      minX = Math.min(minX, x);
      maxX = Math.max(maxX, x);
      minY = Math.min(minY, y);
      maxY = Math.max(maxY, y);

      const pNode: PositionedNode = {
        node,
        x,
        y,
        phaseIndex: phaseIdx,
      };

      positionedNodes.push(pNode);
      nodeMap.set(node.id, pNode);
    });
  });

  const edges: EdgeConnection[] = [];
  positionedNodes.forEach((target) => {
    target.node.prerequisites.forEach((prereqId) => {
      const source = nodeMap.get(prereqId);
      if (source) {
        edges.push({
          fromNodeId: source.node.id,
          toNodeId: target.node.id,
          fromX: source.x,
          fromY: source.y,
          toX: target.x,
          toY: target.y,
        });
      }
    });
  });

  return {
    nodes: positionedNodes,
    edges,
    bounds: { minX: minX - 100, maxX: maxX + 100, minY: minY - 100, maxY: maxY + 100 },
  };
}

/**
 * Computes 2D coordinates for the Algorithm Arena organized into 4 distinct constellations.
 */
export function computeArenaNodePositions(): {
  nodes: PositionedNode[];
  edges: EdgeConnection[];
  bounds: { minX: number; maxX: number; minY: number; maxY: number };
} {
  const positionedNodes: PositionedNode[] = [];
  const nodeMap = new Map<string, PositionedNode>();

  let minX = 0;
  let maxX = 0;
  let minY = 0;
  let maxY = 0;

  curriculumMap.algorithmArena.sections.forEach((section, sectionIdx) => {
    const col = sectionIdx % 2;
    const row = Math.floor(sectionIdx / 2);
    const clusterCenterX = col * 600 + 250;
    const clusterCenterY = row * 500 + 200;

    const count = section.nodes.length;
    section.nodes.forEach((node, nodeIdx) => {
      const angle = (nodeIdx / (count || 1)) * Math.PI * 2;
      const radius = 70 + (nodeIdx % 3) * 40;

      const x = Math.round(clusterCenterX + Math.cos(angle) * radius);
      const y = Math.round(clusterCenterY + Math.sin(angle) * radius);

      minX = Math.min(minX, x);
      maxX = Math.max(maxX, x);
      minY = Math.min(minY, y);
      maxY = Math.max(maxY, y);

      const pNode: PositionedNode = {
        node,
        x,
        y,
        phaseIndex: sectionIdx,
      };

      positionedNodes.push(pNode);
      nodeMap.set(node.id, pNode);
    });
  });

  const edges: EdgeConnection[] = [];
  positionedNodes.forEach((target) => {
    target.node.prerequisites.forEach((prereqId) => {
      const source = nodeMap.get(prereqId);
      if (source) {
        edges.push({
          fromNodeId: source.node.id,
          toNodeId: target.node.id,
          fromX: source.x,
          fromY: source.y,
          toX: target.x,
          toY: target.y,
        });
      }
    });
  });

  return {
    nodes: positionedNodes,
    edges,
    bounds: { minX: minX - 100, maxX: maxX + 100, minY: minY - 100, maxY: maxY + 100 },
  };
}
