import { curriculumMap } from '../curriculum-map';
import type { ConceptNode, PhaseConfig, PhaseId, SkillNodeDef } from '../types';

export type LoadedMissionTarget =
  | {
      kind: 'authored';
      node: ConceptNode;
      nodeDef?: SkillNodeDef;
      phaseConfig?: PhaseConfig;
    }
  | {
      kind: 'preview';
      nodeDef: SkillNodeDef;
      phaseConfig: PhaseConfig;
      previewNode: ConceptNode;
    };

function findNodeMetadata(id: string): {
  nodeDef?: SkillNodeDef;
  phaseConfig?: PhaseConfig;
  track: 'campaign' | 'algorithm-arena';
  phase: PhaseId;
} | null {
  for (const phase of curriculumMap.phases) {
    const found = phase.nodes.find((n) => n.id === id);
    if (found) {
      return {
        nodeDef: found,
        phaseConfig: phase,
        track: 'campaign',
        phase: phase.id,
      };
    }
  }

  for (const section of curriculumMap.algorithmArena.sections) {
    const found = section.nodes.find((n) => n.id === id);
    if (found) {
      return {
        nodeDef: found,
        track: 'algorithm-arena',
        phase: found.phase,
      };
    }
  }

  return null;
}

const loadedCache = new Map<string, LoadedMissionTarget>();

/**
 * Dynamically imports only the requested phase's node bundle so the initial
 * MissionRunner load never bundles all 319 nodes eagerly.
 */
export async function loadConceptNode(id: string): Promise<LoadedMissionTarget | null> {
  const cached = loadedCache.get(id);
  if (cached) return cached;

  const meta = findNodeMetadata(id);
  if (!meta?.nodeDef) return null;

  const { nodeDef, phaseConfig, track, phase } = meta;

  if (nodeDef.status === 'coming-soon' && phaseConfig) {
    const { PREVIEW_NODES, createPreviewNode } = await import('./p4-p12-previews');
    const titleEn = typeof nodeDef.title === 'string' ? nodeDef.title : nodeDef.title.en;
    const titleTa = typeof nodeDef.title === 'string' ? nodeDef.title : nodeDef.title.ta;
    const topics = nodeDef.subtopics?.length ? nodeDef.subtopics : nodeDef.tags;

    const previewNode =
      PREVIEW_NODES[id] ??
      createPreviewNode(
        nodeDef.id,
        phase,
        titleEn,
        titleTa,
        nodeDef.kadaiTieIn,
        nodeDef.tags,
        `${phase} Roadmap Syllabus — ${titleEn}: Covers ${topics.join(', ')}. Kadai objective: ${nodeDef.kadaiTieIn}`,
        `${phase} Syllabus — ${titleTa}: ${topics.join(', ')} topics cover aagum.`,
        track,
        nodeDef.subtopics,
        nodeDef.prerequisites
      );

    const result: LoadedMissionTarget = {
      kind: 'preview',
      nodeDef,
      phaseConfig,
      previewNode,
    };
    loadedCache.set(id, result);
    return result;
  }

  let rawNode: ConceptNode | undefined;

  if (track === 'algorithm-arena') {
    const mod = await import('./algorithm-arena');
    rawNode = mod.ALGORITHM_ARENA_NODES[id];
  } else if (phase === 'P0') {
    const mod = await import('./p0-desk-setup');
    rawNode = mod.P0_NODES[id];
  } else if (phase === 'P1') {
    const mod = await import('./p1-python-properly');
    rawNode = mod.P1_NODES[id];
  } else if (phase === 'P2') {
    const mod = await import('./p2-web-works');
    rawNode = mod.P2_NODES[id];
  } else if (phase === 'P3') {
    const mod = await import('./p3-fastapi-core');
    rawNode = mod.P3_NODES[id];
  }

  if (!rawNode) return null;

  const { ensureThreeTierHints } = await import('./node-builder');
  const node = ensureThreeTierHints(rawNode);
  const result: LoadedMissionTarget = {
    kind: 'authored',
    node,
    nodeDef,
    phaseConfig,
  };
  loadedCache.set(id, result);
  return result;
}
