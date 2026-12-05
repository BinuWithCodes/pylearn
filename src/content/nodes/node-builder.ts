import type { BilingualString } from '../../i18n/types';
import type {
  CodeChallenge,
  ConceptNode,
  PhaseId,
  TrackId,
  WiringBlock,
  WiringConnection,
} from '../types';

export type BiTuple = readonly [en: string, ta: string];

function bi(pair: BiTuple): BilingualString {
  return { en: pair[0], ta: pair[1] };
}

export interface AuthoredNodeSpec {
  id: string;
  phase: PhaseId;
  track?: TrackId;
  title: BiTuple;
  minutes?: number;
  kadaiTieIn: string;
  prerequisites: string[];
  tags: string[];
  hookEngine?: 'blueprint-workbench' | 'interactive-preview' | 'quick-poke';
  hookPrompt: BiTuple;
  hookSnippet: string;
  explainerId?: string;
  plain: BiTuple;
  analogy: BiTuple;
  tanglish: BiTuple;
  tinkerSnippet?: string;
  predict: {
    snippet: string;
    question: BiTuple;
    options: BiTuple[];
    answer: number;
    feedback: BiTuple;
  };
  worked: {
    title: BiTuple;
    code: string;
    steps: { line: number; text: BiTuple; state?: string }[];
  };
  parsonsPrompt: BiTuple;
  parsonsLines: string[];
  wiring?: {
    prompt: BiTuple;
    blocks: WiringBlock[];
    correctConnections: WiringConnection[];
  };
  gap: {
    prompt: BiTuple;
    starterCode: string;
    solutionCode: string;
    blanks: { id: string; placeholder: string; expected: string }[];
  };
  freeCode: {
    starter: string;
    solution: string;
    hints: BiTuple[];
    visibleTests: string;
  };
  explain: {
    prompt: BiTuple;
    answer: BiTuple;
    keyPoints: BiTuple[];
  };
  mcq: {
    prompt: BiTuple;
    snippet: string;
    options: BiTuple[];
    answer: number;
    explanation: BiTuple;
  };
  codeChallenge: {
    prompt: BiTuple;
    starter: string;
    solution: string;
    visibleTests: string;
    hiddenTests: string;
    astRules: CodeChallenge['astRules'];
  };
  fsrs: {
    front: BiTuple;
    back: BiTuple;
  };
  notYet: BiTuple;
}

export function ensureThreeTierHints(node: ConceptNode): ConceptNode {
  const existing = node.freeCode.hints ?? [];
  if (existing.length >= 3) return node;

  const tier1: BilingualString = existing[0] ?? {
    en: `Start small: ${node.notYet.altExplanation.en}`,
    ta: `Chinna step-aa start pannunga: ${node.notYet.altExplanation.ta}`,
  };

  const stepHint = node.workedExample?.steps?.[0]?.explanation;
  const tier2: BilingualString =
    existing[1] ??
    (existing.length === 1 && stepHint
      ? {
          en: `Pattern clue: ${stepHint.en}`,
          ta: `Pattern clue: ${stepHint.ta}`,
        }
      : {
          en: `Check the core idea: ${node.concept.tanglishCard.en}`,
          ta: `Main idea paaru: ${node.concept.tanglishCard.ta}`,
        });

  const firstKeyLine = (node.freeCode.solution || '')
    .split('\n')
    .map((l) => l.trim())
    .find((l) => l.length > 0 && !l.startsWith('#') && !l.startsWith('import ') && !l.startsWith('from '));

  const tier3: BilingualString = {
    en: firstKeyLine
      ? `Almost there! Begin your logic around: \`${firstKeyLine}\` — then return the expected value (or click "Peek at Working Example" after 2 tries).`
      : `Look at Step 3 (Code Theater) or Step 4 (Blueprint) for the exact line order, then test with Run.`,
    ta: firstKeyLine
      ? `Almost there! Indha line maadhiri start pannunga: \`${firstKeyLine}\` — apram expected result return pannunga (2 tries apram Working Example-um paakalam).`
      : `Step 3 (Code Theater) illana Step 4 (Blueprint) paarthu same pattern-la try pannunga.`,
  };

  const padded = existing.length === 0 ? [tier1, tier2, tier3] : existing.length === 1 ? [existing[0], tier2, tier3] : [existing[0], existing[1], tier3];

  return {
    ...node,
    freeCode: {
      ...node.freeCode,
      hints: padded,
    },
  };
}

export function buildAuthoredNode(spec: AuthoredNodeSpec): ConceptNode {
  const blocks = spec.parsonsLines.map((code, idx) => ({
    id: `p${idx + 1}`,
    code,
  }));
  const canonicalOrder = blocks.map((b) => b.id);
  const scrambledBlocks =
    blocks.length >= 3
      ? [blocks[1], blocks[blocks.length - 1], blocks[0], ...blocks.slice(2, -1)]
      : blocks.length === 2
      ? [blocks[1], blocks[0]]
      : blocks;

  return {
    id: spec.id,
    phase: spec.phase,
    track: spec.track ?? 'campaign',
    title: bi(spec.title),
    estimatedMinutes: spec.minutes ?? 25,
    kadaiTieIn: spec.kadaiTieIn,
    prerequisites: spec.prerequisites,
    tags: spec.tags,
    playFirstHook: {
      engine: spec.hookEngine ?? 'interactive-preview',
      prompt: bi(spec.hookPrompt),
      initialSnippet: spec.hookSnippet,
    },
    concept: {
      plain: bi(spec.plain),
      analogy: bi(spec.analogy),
      tanglishCard: bi(spec.tanglish),
      tinkerSnippet: spec.tinkerSnippet ?? spec.hookSnippet,
      explainerId: spec.explainerId,
    },
    predictOutput: {
      snippet: spec.predict.snippet,
      question: bi(spec.predict.question),
      options: spec.predict.options.map(bi),
      answer: spec.predict.answer,
      feedback: bi(spec.predict.feedback),
    },
    workedExample: {
      title: bi(spec.worked.title),
      code: spec.worked.code,
      steps: spec.worked.steps.map((s) => ({
        line: s.line,
        explanation: bi(s.text),
        stateCallout: s.state,
      })),
    },
    parsons: {
      prompt: bi(spec.parsonsPrompt),
      scrambledBlocks,
      canonicalOrder,
    },
    architectureWiring: spec.wiring
      ? {
          prompt: bi(spec.wiring.prompt),
          blocks: spec.wiring.blocks,
          correctConnections: spec.wiring.correctConnections,
        }
      : undefined,
    gap: {
      prompt: bi(spec.gap.prompt),
      starterCode: spec.gap.starterCode,
      solutionCode: spec.gap.solutionCode,
      blanks: spec.gap.blanks,
    },
    freeCode: {
      starter: spec.freeCode.starter,
      solution: spec.freeCode.solution,
      hints: spec.freeCode.hints.map(bi),
      visibleTests: spec.freeCode.visibleTests,
    },
    explainItBack: {
      prompt: bi(spec.explain.prompt),
      rubricModelAnswer: bi(spec.explain.answer),
      keyPoints: spec.explain.keyPoints.map(bi),
    },
    masteryCheck: {
      passMark: 0.85,
      challenge: {
        prompt: bi(spec.mcq.prompt),
        snippet: spec.mcq.snippet,
        options: spec.mcq.options.map(bi),
        answer: spec.mcq.answer,
        explanation: bi(spec.mcq.explanation),
      },
      codeChallenge: {
        prompt: bi(spec.codeChallenge.prompt),
        starter: spec.codeChallenge.starter,
        solution: spec.codeChallenge.solution,
        visibleTests: spec.codeChallenge.visibleTests,
        hiddenTests: spec.codeChallenge.hiddenTests,
        astRules: spec.codeChallenge.astRules,
      },
    },
    fsrsCard: {
      front: bi(spec.fsrs.front),
      back: bi(spec.fsrs.back),
    },
    notYet: {
      altExplanation: bi(spec.notYet),
    },
  };
}
