import type { ConceptNode, PhaseId } from '../types';
import { P0_NODES } from './p0-desk-setup';
import { P1_NODES } from './p1-python-properly';
import { P2_NODES } from './p2-web-works';
import { P3_NODES } from './p3-fastapi-core';
import { ALGORITHM_ARENA_NODES } from './algorithm-arena';
import { PREVIEW_NODES, createPreviewNode } from './p4-p12-previews';
import { ensureThreeTierHints } from './node-builder';
import { curriculumMap } from '../curriculum-map';

const rawAuthoredNodes: Record<string, ConceptNode> = {
  ...P0_NODES,
  ...P1_NODES,
  ...P2_NODES,
  ...P3_NODES,
  ...ALGORITHM_ARENA_NODES,
  ...PREVIEW_NODES,
};

const authoredNodes: Record<string, ConceptNode> = Object.fromEntries(
  Object.entries(rawAuthoredNodes).map(([id, node]) => [id, ensureThreeTierHints(node)])
);

const previewCache: Record<string, ConceptNode> = {};

export function getConceptNode(id: string): ConceptNode | null {
  if (authoredNodes[id]) return authoredNodes[id];
  if (previewCache[id]) return previewCache[id];

  // Dynamically resolve ONLY 'coming-soon' campaign or algorithm arena preview nodes
  for (const phase of curriculumMap.phases) {
    const nodeDef = phase.nodes.find((n) => n.id === id);
    if (nodeDef && nodeDef.status === 'coming-soon') {
      const titleEn = typeof nodeDef.title === 'string' ? nodeDef.title : nodeDef.title.en;
      const titleTa = typeof nodeDef.title === 'string' ? nodeDef.title : nodeDef.title.ta;
      const topics = nodeDef.subtopics?.length ? nodeDef.subtopics : nodeDef.tags;
      const preview = createPreviewNode(
        nodeDef.id,
        phase.id as PhaseId,
        titleEn,
        titleTa,
        nodeDef.kadaiTieIn,
        nodeDef.tags,
        `${phase.id} Roadmap Syllabus — ${titleEn}: Covers ${topics.join(', ')}. Kadai objective: ${nodeDef.kadaiTieIn}`,
        `${phase.id} Syllabus — ${titleTa}: ${topics.join(', ')} topics cover aagum.`,
        'campaign',
        nodeDef.subtopics,
        nodeDef.prerequisites
      );
      previewCache[id] = preview;
      return preview;
    }
  }

  for (const section of curriculumMap.algorithmArena.sections) {
    const arenaNode = section.nodes.find((n) => n.id === id);
    if (arenaNode && arenaNode.status === 'coming-soon') {
      const titleEn = typeof arenaNode.title === 'string' ? arenaNode.title : arenaNode.title.en;
      const titleTa = typeof arenaNode.title === 'string' ? arenaNode.title : arenaNode.title.ta;
      const topics = arenaNode.subtopics?.length ? arenaNode.subtopics : arenaNode.tags;
      const preview = createPreviewNode(
        arenaNode.id,
        arenaNode.phase,
        titleEn,
        titleTa,
        arenaNode.kadaiTieIn,
        arenaNode.tags,
        `Algorithm Arena (${section.title.en}) — ${titleEn}: Covers ${topics.join(', ')}. Backend tie-in: ${arenaNode.kadaiTieIn}`,
        `Algorithm Arena (${section.title.ta}) — ${titleTa}: ${topics.join(', ')} cover aagum.`,
        'algorithm-arena',
        arenaNode.subtopics,
        arenaNode.prerequisites
      );
      previewCache[id] = preview;
      return preview;
    }
  }

  return null;
}

export function getAllAuthoredNodes(): ConceptNode[] {
  return Object.values(authoredNodes);
}
