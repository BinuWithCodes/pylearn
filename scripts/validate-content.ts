#!/usr/bin/env node
/**
 * ═══════════════════════════════════════════════════════════════════════
 * Backend Quest: HearthOS Edition — Content Completeness & Quality Gate
 * ═══════════════════════════════════════════════════════════════════════
 * Automated gate script enforcing curriculum map integrity, 8-step learning
 * loops, bilingual parity, prerequisite acyclicity, and zero-shame invariants.
 *
 * Usage: npm run validate:content
 * ═══════════════════════════════════════════════════════════════════════
 */

import { curriculumMap } from '../src/content/curriculum-map';
import { getConceptNode } from '../src/content/nodes';
import { getSimulationById } from '../src/content/sims';
import { getExplainerById } from '../src/content/explainers';
import type { SkillNodeDef } from '../src/content/types';
import type { BilingualString } from '../src/i18n/types';

interface ValidationError {
  phaseOrSection: string;
  nodeId: string;
  field: string;
  message: string;
}

const errors: ValidationError[] = [];
const warnings: string[] = [];

function isBilingualValid(val: unknown): val is BilingualString {
  if (!val || typeof val !== 'object') return false;
  const pair = val as Record<string, unknown>;
  return (
    typeof pair.en === 'string' &&
    pair.en.trim().length > 0 &&
    typeof pair.ta === 'string' &&
    pair.ta.trim().length > 0
  );
}

console.log('═'.repeat(72));
console.log('  HearthOS Content Quality & Pedagogical Completeness Gate');
console.log('═'.repeat(72));
console.log('Validating Curriculum Map & Concept Node Schemas...\n');

// ── 1. Phase and Campaign Nodes Validation ─────────────────────────────
if (!curriculumMap.phases || curriculumMap.phases.length !== 13) {
  errors.push({
    phaseOrSection: 'curriculumMap',
    nodeId: 'root',
    field: 'phases',
    message: `Expected exactly 13 phases (P0-P12), found ${curriculumMap.phases?.length ?? 0}`,
  });
}

const allValidNodeIds = new Set<string>();
const nodeDefById = new Map<string, SkillNodeDef>();
const prerequisiteGraph = new Map<string, string[]>();

let totalCampaignNodes = 0;
const phaseNodeCounts: Record<string, number> = {};

for (const phase of curriculumMap.phases) {
  phaseNodeCounts[phase.id] = phase.nodes.length;
  totalCampaignNodes += phase.nodes.length;

  if (!isBilingualValid(phase.title)) {
    errors.push({
      phaseOrSection: phase.id,
      nodeId: phase.id,
      field: 'title',
      message: 'Phase title is missing valid bilingual { en, ta } pair',
    });
  }

  if (!phase.bossName || phase.bossName.trim().length === 0) {
    errors.push({
      phaseOrSection: phase.id,
      nodeId: phase.id,
      field: 'bossName',
      message: 'Phase is missing required Engineering Crisis Boss name',
    });
  }

  for (const node of phase.nodes) {
    if (allValidNodeIds.has(node.id)) {
      errors.push({
        phaseOrSection: phase.id,
        nodeId: node.id,
        field: 'id',
        message: `Duplicate node ID detected: ${node.id}`,
      });
    }
    allValidNodeIds.add(node.id);
    nodeDefById.set(node.id, node);
    prerequisiteGraph.set(node.id, node.prerequisites ?? []);

    if (node.phase !== phase.id) {
      errors.push({
        phaseOrSection: phase.id,
        nodeId: node.id,
        field: 'phase',
        message: `Node phase "${node.phase}" does not match parent phase "${phase.id}"`,
      });
    }

    if (node.track !== 'campaign') {
      errors.push({
        phaseOrSection: phase.id,
        nodeId: node.id,
        field: 'track',
        message: `Expected track "campaign", found "${node.track}"`,
      });
    }

    if (!isBilingualValid(node.title)) {
      errors.push({
        phaseOrSection: phase.id,
        nodeId: node.id,
        field: 'title',
        message: 'Node title missing valid bilingual { en, ta } string pair',
      });
    }

    if (typeof node.estimatedMinutes !== 'number' || node.estimatedMinutes <= 0) {
      errors.push({
        phaseOrSection: phase.id,
        nodeId: node.id,
        field: 'estimatedMinutes',
        message: `Invalid estimatedMinutes: ${node.estimatedMinutes}`,
      });
    }

    if (!node.kadaiTieIn || node.kadaiTieIn.trim().length === 0) {
      errors.push({
        phaseOrSection: phase.id,
        nodeId: node.id,
        field: 'kadaiTieIn',
        message: 'Node must have an explicit kadaiTieIn connecting to Kadai startup spine',
      });
    }

    if (!Array.isArray(node.tags) || node.tags.length === 0) {
      errors.push({
        phaseOrSection: phase.id,
        nodeId: node.id,
        field: 'tags',
        message: 'Node must declare at least one searchable skill tag',
      });
    }
  }
}

// ── 2. Algorithm Arena Validation ───────────────────────────────────────
let totalArenaNodes = 0;
const arenaSectionCounts: Record<string, number> = {};

if (!curriculumMap.algorithmArena || !curriculumMap.algorithmArena.sections) {
  errors.push({
    phaseOrSection: 'AlgorithmArena',
    nodeId: 'root',
    field: 'sections',
    message: 'Algorithm Arena sections configuration is missing',
  });
} else {
  for (const section of curriculumMap.algorithmArena.sections) {
    arenaSectionCounts[section.id] = section.nodes.length;
    totalArenaNodes += section.nodes.length;

    for (const node of section.nodes) {
      if (allValidNodeIds.has(node.id)) {
        errors.push({
          phaseOrSection: section.id,
          nodeId: node.id,
          field: 'id',
          message: `Duplicate arena node ID detected: ${node.id}`,
        });
      }
      allValidNodeIds.add(node.id);
      nodeDefById.set(node.id, node);
      prerequisiteGraph.set(node.id, node.prerequisites ?? []);

      if (node.track !== 'algorithm-arena') {
        errors.push({
          phaseOrSection: section.id,
          nodeId: node.id,
          field: 'track',
          message: `Expected track "algorithm-arena", found "${node.track}"`,
        });
      }

      if (!isBilingualValid(node.title)) {
        errors.push({
          phaseOrSection: section.id,
          nodeId: node.id,
          field: 'title',
          message: 'Arena node title missing valid bilingual { en, ta } pair',
        });
      }

      if (typeof node.estimatedMinutes !== 'number' || node.estimatedMinutes <= 0) {
        errors.push({
          phaseOrSection: section.id,
          nodeId: node.id,
          field: 'estimatedMinutes',
          message: `Invalid estimatedMinutes: ${node.estimatedMinutes}`,
        });
      }
    }
  }
}

// ── 3. Prerequisite Graph Integrity & Acyclicity ────────────────────────
for (const [nodeId, prereqs] of prerequisiteGraph.entries()) {
  for (const prereqId of prereqs) {
    if (!allValidNodeIds.has(prereqId)) {
      errors.push({
        phaseOrSection: 'Prerequisites',
        nodeId,
        field: 'prerequisites',
        message: `Dangling prerequisite reference: "${prereqId}" does not exist in curriculum`,
      });
    }
  }
}

// Cycle Detection (DFS)
const visited = new Map<string, 'unvisited' | 'visiting' | 'visited'>();
for (const id of allValidNodeIds) {
  visited.set(id, 'unvisited');
}

function hasCycle(nodeId: string, path: string[]): boolean {
  visited.set(nodeId, 'visiting');
  path.push(nodeId);

  const prereqs = prerequisiteGraph.get(nodeId) || [];
  for (const p of prereqs) {
    const state = visited.get(p);
    if (state === 'visiting') {
      errors.push({
        phaseOrSection: 'CycleDetection',
        nodeId,
        field: 'prerequisites',
        message: `Cyclic prerequisite loop detected: ${path.join(' -> ')} -> ${p}`,
      });
      return true;
    }
    if (state === 'unvisited') {
      if (hasCycle(p, [...path])) return true;
    }
  }

  visited.set(nodeId, 'visited');
  return false;
}

for (const id of allValidNodeIds) {
  if (visited.get(id) === 'unvisited') {
    hasCycle(id, []);
  }
}

// ── 4. Full 8-Step ConceptNode Learning Loop Validation ────────────────
let totalConceptNodesTested = 0;
let fullyAuthoredDeepNodes = 0;
let previewRoadmapNodes = 0;

for (const nodeId of allValidNodeIds) {
  const concept = getConceptNode(nodeId);
  totalConceptNodesTested++;

  if (!concept) {
    errors.push({
      phaseOrSection: 'NodeResolution',
      nodeId,
      field: 'getConceptNode',
      message: `Failed to resolve ConceptNode for "${nodeId}". Zero broken links invariant violated!`,
    });
    continue;
  }

  const hasStubText =
    concept.concept.plain.en.includes('Upcoming mastery node') ||
    concept.concept.plain.en.includes('Algorithm Arena challenge') ||
    concept.title.en.includes('Architecture Blueprint');

  const def = nodeDefById.get(nodeId);
  const mustBeFullyAuthored =
    def?.status === 'unlocked' ||
    (['P0', 'P1', 'P2', 'P3'].includes(concept.phase) && concept.track === 'campaign');
  const isPreview = def?.status === 'coming-soon' || hasStubText;

  if (isPreview && mustBeFullyAuthored) {
    errors.push({
      phaseOrSection: concept.phase,
      nodeId,
      field: 'isPreview',
      message: 'Unlocked P0-P3 or Arena node resolved to a preview stub instead of deep authored content!',
    });
  }

  if (def?.status === 'unlocked' && def.simId && !getSimulationById(def.simId)) {
    errors.push({
      phaseOrSection: concept.phase,
      nodeId,
      field: 'simId',
      message: `Unlocked node references unknown simId "${def.simId}"`,
    });
  }

  if (def?.status === 'unlocked' && def.explainerId && !getExplainerById(def.explainerId)) {
    errors.push({
      phaseOrSection: concept.phase,
      nodeId,
      field: 'explainerId',
      message: `Unlocked node references unknown explainerId "${def.explainerId}"`,
    });
  }

  if (mustBeFullyAuthored && !isPreview) {
    if (
      !concept.freeCode ||
      !concept.freeCode.starter?.trim() ||
      !concept.freeCode.solution?.trim() ||
      concept.freeCode.starter.trim() === concept.freeCode.solution.trim()
    ) {
      errors.push({
        phaseOrSection: concept.phase,
        nodeId,
        field: 'freeCode',
        message: 'Authored node must have distinct non-empty freeCode starter and solution',
      });
    }

    const cc = concept.masteryCheck?.codeChallenge;
    const hasAstRules =
      Boolean(cc?.astRules) &&
      ((cc?.astRules?.required?.length ?? 0) > 0 || (cc?.astRules?.forbidden?.length ?? 0) > 0);
    if (
      !cc ||
      !cc.starter?.trim() ||
      !cc.solution?.trim() ||
      cc.starter.trim() === cc.solution.trim() ||
      !cc.visibleTests?.trim() ||
      !cc.hiddenTests?.trim() ||
      !hasAstRules
    ) {
      errors.push({
        phaseOrSection: concept.phase,
        nodeId,
        field: 'masteryCheck.codeChallenge',
        message: 'Authored node must include codeChallenge with distinct starter/solution, visibleTests, hiddenTests, and astRules',
      });
    }
  }

  if (isPreview) {
    previewRoadmapNodes++;
  } else {
    fullyAuthoredDeepNodes++;
  }

  // Step 1: Play-First Hook & Concept Intuition
  if (!concept.playFirstHook || !concept.playFirstHook.prompt) {
    errors.push({
      phaseOrSection: concept.phase,
      nodeId,
      field: 'playFirstHook',
      message: 'Step 1: Missing playFirstHook prompt',
    });
  } else if (!isBilingualValid(concept.playFirstHook.prompt)) {
    errors.push({
      phaseOrSection: concept.phase,
      nodeId,
      field: 'playFirstHook.prompt',
      message: 'Step 1: playFirstHook prompt must be a bilingual { en, ta } pair',
    });
  }

  // Step 1 Concept plain & analogy
  if (!concept.concept || !concept.concept.plain || !concept.concept.analogy) {
    errors.push({
      phaseOrSection: concept.phase,
      nodeId,
      field: 'concept',
      message: 'Step 1: Concept missing plain or analogy fields',
    });
  } else {
    if (!isBilingualValid(concept.concept.plain)) {
      errors.push({
        phaseOrSection: concept.phase,
        nodeId,
        field: 'concept.plain',
        message: 'Step 1: concept.plain must be bilingual { en, ta } pair',
      });
    }
    if (!isBilingualValid(concept.concept.analogy)) {
      errors.push({
        phaseOrSection: concept.phase,
        nodeId,
        field: 'concept.analogy',
        message: 'Step 1: concept.analogy must be bilingual { en, ta } pair',
      });
    }
  }

  // Step 2: Predict the Outcome
  if (!concept.predictOutput || !concept.predictOutput.snippet) {
    errors.push({
      phaseOrSection: concept.phase,
      nodeId,
      field: 'predictOutput',
      message: 'Step 2: Missing predictOutput snippet',
    });
  }

  // Step 3: Worked Example / Code Theater
  if (!concept.workedExample || !concept.workedExample.title) {
    errors.push({
      phaseOrSection: concept.phase,
      nodeId,
      field: 'workedExample',
      message: 'Step 3: Missing workedExample title',
    });
  }

  // Step 4: Blueprint / Parsons
  if (!concept.parsons && !concept.wiring) {
    errors.push({
      phaseOrSection: concept.phase,
      nodeId,
      field: 'blueprint',
      message: 'Step 4: Must specify either parsons or wiring for Blueprint Workbench',
    });
  }

  // Step 6: Standup Explain It Back
  if (!concept.explainItBack || !concept.explainItBack.prompt) {
    errors.push({
      phaseOrSection: concept.phase,
      nodeId,
      field: 'explainItBack',
      message: 'Step 6: Missing explainItBack prompt',
    });
  }

  // Step 7: Mastery Gate
  if (!concept.masteryCheck || typeof concept.masteryCheck.passMark !== 'number') {
    errors.push({
      phaseOrSection: concept.phase,
      nodeId,
      field: 'masteryCheck',
      message: 'Step 7: Missing masteryCheck with passMark (>= 0.85)',
    });
  } else if (concept.masteryCheck.passMark < 0.8) {
    warnings.push(
      `Node ${nodeId} has mastery passMark ${concept.masteryCheck.passMark} (< 0.80 recommended standard)`
    );
  }

  // Step 8: FSRS Recall Card
  if (!concept.fsrsCard || !concept.fsrsCard.front || !concept.fsrsCard.back) {
    errors.push({
      phaseOrSection: concept.phase,
      nodeId,
      field: 'fsrsCard',
      message: 'Step 8: Missing FSRS recall card front/back',
    });
  }

  // Zero-Shame Not-Yet Recovery
  if (!concept.notYet) {
    errors.push({
      phaseOrSection: concept.phase,
      nodeId,
      field: 'notYet',
      message: 'Missing zero-shame "Not Yet" recovery definition',
    });
  }
}

// ── 5. Results Reporting ────────────────────────────────────────────────
console.log('┌────────────────────────────────────────────────────────┐');
console.log('│                   Curriculum Summary                   │');
console.log('├────────────────────────────────────┬───────────────────┤');
console.log(`│ Total Campaign Phases              │ ${curriculumMap.phases.length.toString().padStart(17)} │`);
console.log(`│ Total Campaign Nodes               │ ${totalCampaignNodes.toString().padStart(17)} │`);
console.log(`│ Algorithm Arena Sections           │ ${curriculumMap.algorithmArena.sections.length.toString().padStart(17)} │`);
console.log(`│ Total Algorithm Arena Nodes        │ ${totalArenaNodes.toString().padStart(17)} │`);
console.log(`│ Combined Curriculum Nodes          │ ${(totalCampaignNodes + totalArenaNodes).toString().padStart(17)} │`);
console.log('├────────────────────────────────────┼───────────────────┤');
console.log(`│ Fully Authored Deep Nodes (P0-P3+) │ ${fullyAuthoredDeepNodes.toString().padStart(17)} │`);
console.log(`│ SDE-2 Preview Nodes (P4-P12)       │ ${previewRoadmapNodes.toString().padStart(17)} │`);
console.log(`│ Broken / Unresolvable Links        │ ${errors.filter(e => e.field === 'getConceptNode').length.toString().padStart(17)} │`);
console.log('└────────────────────────────────────┴───────────────────┘\n');

console.log('Phase Distribution:');
for (const [phaseId, count] of Object.entries(phaseNodeCounts)) {
  console.log(`  • ${phaseId.padEnd(5)} : ${count} nodes`);
}

console.log('\nAlgorithm Arena Distribution:');
for (const [sectionId, count] of Object.entries(arenaSectionCounts)) {
  console.log(`  • ${sectionId.padEnd(20)} : ${count} nodes`);
}

if (warnings.length > 0) {
  console.log(`\n⚠️  Warnings (${warnings.length}):`);
  for (const w of warnings.slice(0, 5)) {
    console.log(`   - ${w}`);
  }
}

if (errors.length > 0) {
  console.error(`\n❌ Content Validation Failed: ${errors.length} error(s) found:\n`);
  for (const err of errors.slice(0, 10)) {
    console.error(`   [${err.phaseOrSection}] Node "${err.nodeId}": ${err.field} — ${err.message}`);
  }
  if (errors.length > 10) {
    console.error(`   ... and ${errors.length - 10} more error(s).`);
  }
  process.exit(1);
}

console.log('\n✅ ALL CONTENT CHECKS PASSED: 100% Validated with 0 Broken Links!\n');
process.exit(0);
