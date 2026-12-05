import type { BilingualString } from '../i18n/types';

// ── Phase & Track identifiers ──────────────────────────────────────────
export type PhaseId = 'P0' | 'P1' | 'P2' | 'P3' | 'P4' | 'P5' | 'P6' | 'P7' | 'P8' | 'P9' | 'P10' | 'P11' | 'P12';
export type TrackId = 'campaign' | 'algorithm-arena';
export type NodeStatus = 'locked' | 'unlocked' | 'in-progress' | 'mastered' | 'coming-soon';

// ── Skill Node (Map level metadata) ────────────────────────────────────
export interface SkillNodeDef {
  /** Unique node identifier, e.g. 'p1-variables-references' */
  id: string;
  phase: PhaseId;
  track: TrackId;
  title: BilingualString;
  /** Estimated completion time in minutes */
  estimatedMinutes: number;
  /** How this node connects to the Kadai spine project */
  kadaiTieIn: string;
  /** Reference to the PySimLab simulation powering this node */
  simId?: string;
  /** Reference to the Explainer visualizer for this node */
  explainerId?: string;
  /** IDs of prerequisite nodes that must be mastered first */
  prerequisites: string[];
  /** Searchable skill tags */
  tags: string[];
  /** Exhaustive granular syllabus sub-topics covered in this mission */
  subtopics?: string[];
  status: NodeStatus;
}

// ── 8-Step Loop Detailed Content Schema ────────────────────────────────
export type StepIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;

export interface ParsonsBlock {
  id: string;
  code: string;
  defaultIndent?: number;
}

export interface WiringBlock {
  id: string;
  label: string;
  type: 'client' | 'gateway' | 'app' | 'database' | 'middleware' | 'handler';
}

export interface WiringConnection {
  from: string;
  to: string;
}

export interface CodeChallenge {
  prompt: BilingualString;
  starter: string;
  solution?: string;
  visibleTests: string;
  hiddenTests: string;
  astRules?: { required?: string[]; forbidden?: string[] };
}

export interface ConceptNode {
  id: string;
  phase: PhaseId;
  track: TrackId;
  title: BilingualString;
  estimatedMinutes: number;
  kadaiTieIn: string;
  prerequisites: string[];
  tags: string[];

  // Step 1: Play-First Hook & Concept Intuition
  playFirstHook: {
    engine: 'blueprint-workbench' | 'interactive-preview' | 'quick-poke';
    prompt: BilingualString;
    initialSnippet?: string;
    initialData?: unknown;
  };
  concept: {
    plain: BilingualString;
    analogy: BilingualString;
    tanglishCard: BilingualString; // "Idhu enna?" card
    tinkerSnippet?: string;
    explainerId?: string;
    cheatSheet?: { term: string; fullForm: string; meaning: string; badge?: string }[];
  };

  // Step 2: Predict-the-Outcome
  predictOutput: {
    snippet: string;
    question: BilingualString;
    options: BilingualString[];
    answer: number; // 0-indexed
    feedback: BilingualString; // Supportive amber explanation
  };

  // Step 3: Code Theater (Worked Example)
  workedExample: {
    title: BilingualString;
    code: string;
    steps: {
      line: number;
      explanation: BilingualString;
      stateCallout?: string;
    }[];
  };

  // Step 4: Blueprint / Parsons Assembly
  parsons: {
    prompt: BilingualString;
    scrambledBlocks: ParsonsBlock[];
    canonicalOrder: string[]; // Block IDs in correct order
    requiredIndents?: Record<string, number>; // Block ID to required indent level (0, 1, 2)
  };
  architectureWiring?: {
    prompt: BilingualString;
    blocks: WiringBlock[];
    correctConnections: WiringConnection[];
  };

  // Step 5: Scaffold-and-Fade Live Repair
  gap: {
    prompt: BilingualString;
    starterCode: string;
    solutionCode: string;
    blanks: { id: string; placeholder: string; expected: string }[];
  };
  freeCode: {
    starter: string;
    solution: string;
    hints: BilingualString[]; // 3-tier hint ladder
    visibleTests?: string;
  };

  // Step 6: Standup Explain-It-Back
  explainItBack: {
    prompt: BilingualString;
    rubricModelAnswer: BilingualString;
    keyPoints: BilingualString[];
  };

  // Step 7: Mastery Gate (>= 85%)
  masteryCheck: {
    passMark: number; // 0.85
    challenge: {
      prompt: BilingualString;
      snippet: string;
      options: BilingualString[];
      answer: number;
      explanation: BilingualString;
    };
    codeChallenge?: CodeChallenge;
  };

  // Step 8: FSRS Registration & Recall
  fsrsCard: {
    front: BilingualString;
    back: BilingualString;
  };

  // Zero-Shame "Not Yet" Recovery
  notYet: {
    easierVariantId?: string;
    altExplanation: BilingualString;
  };
}

// ── Phase Config ───────────────────────────────────────────────────────
export interface MiniProjectSpec {
  id: string;
  nodeId?: string;
  title: BilingualString;
  skillsPracticed: string[];
  explanation: BilingualString;
  deliverables: string[];
}

export interface PhaseConfig {
  id: PhaseId;
  title: BilingualString;
  summary?: BilingualString;
  outcomes?: BilingualString[];
  miniProjects?: MiniProjectSpec[];
  targetYoE: string;
  nodeCount: number;
  skippable: boolean;
  bossName: string;
  bossDescription: BilingualString;
  kadaiVersion: string;
  skills: string[];
  nodes: SkillNodeDef[];
}

// ── Algorithm Arena ────────────────────────────────────────────────────
export interface AlgorithmArenaSection {
  id: string;
  title: BilingualString;
  nodes: SkillNodeDef[];
}

export interface AlgorithmArenaConfig {
  id: 'algorithm-arena';
  title: BilingualString;
  sections: AlgorithmArenaSection[];
}

// ── Top-Level Curriculum Map ───────────────────────────────────────────
export interface CurriculumMap {
  phases: PhaseConfig[];
  algorithmArena: AlgorithmArenaConfig;
  totalNodes: number;
  totalArenaNodes: number;
}
