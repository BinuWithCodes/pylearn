import type { CodeReviewPrDef } from '../content/crises/code-reviews';
import type { TradeoffScenarioDef } from '../content/crises/tradeoffs';
import type { BilingualString } from '../i18n/types';

export interface ReviewEvaluationResult {
  approved: boolean;
  message: string;
}

const UNKIND_PHRASES = [
  'stupid',
  'dumb',
  'idiot',
  'trash',
  'garbage',
  'useless',
  'wtf',
  'terrible developer',
];

export function evaluateCodeReview(
  pr: CodeReviewPrDef,
  selectedAntipatterns: string[],
  commentText: string
): ReviewEvaluationResult {
  if (selectedAntipatterns.length === 0) {
    return {
      approved: false,
      message: 'Not yet: Select at least one antipattern tag before submitting.',
    };
  }

  const normalized = commentText.trim().toLowerCase();
  if (normalized.length < 15) {
    return {
      approved: false,
      message:
        'Not yet: Write a specific, constructive review comment (>= 15 chars) explaining why it is risky and how to fix it.',
    };
  }

  if (UNKIND_PHRASES.some((w) => normalized.includes(w))) {
    return {
      approved: false,
      message:
        'Not yet: Keep code review feedback kind and blameless — critique the code pattern and propose a fix, never attack the author.',
    };
  }

  const expected = [...pr.antipatternsPresent].sort();
  const chosen = [...selectedAntipatterns].sort();
  const tagsMatch =
    expected.length === chosen.length && expected.every((tag, idx) => tag === chosen[idx]);

  if (!tagsMatch) {
    return {
      approved: false,
      message:
        'Not yet: Look closely at every `+` line in the diff — check if you missed a tag or selected an unrelated antipattern.',
    };
  }

  const hasFixReasoning = pr.expectedKeywords.some((kw) => normalized.includes(kw.toLowerCase()));
  if (!hasFixReasoning) {
    return {
      approved: false,
      message: `Almost there! You tagged the right issue, now mention the concrete fix in your comment (e.g. ${pr.expectedKeywords
        .slice(0, 3)
        .join(', ')}).`,
    };
  }

  return {
    approved: true,
    message:
      'SDE-2 ACCURACY: Accurate defect catch, concrete fix suggestion, and constructive review tone logged!',
  };
}

export function evaluateTradeoffDefense(
  scenario: TradeoffScenarioDef,
  chosenOption: 'A' | 'B' | null,
  justification: string
): { passed: boolean; message: string } {
  if (!chosenOption) {
    return { passed: false, message: 'Not yet: Pick Architecture Option A or B first.' };
  }
  const normalized = justification.trim().toLowerCase();
  if (normalized.length < 20) {
    return {
      passed: false,
      message: 'Not yet: Write at least 20 characters defending your latency/memory/cost tradeoff.',
    };
  }
  if (chosenOption !== scenario.recommendedOptionAtHighScale) {
    return {
      passed: false,
      message: `Not yet: Drag the scale slider toward peak load and compare the latency math—Option ${scenario.recommendedOptionAtHighScale} avoids the scaling cliff.`,
    };
  }
  const hasMathOrConcept = scenario.expectedReasoningKeywords.some((k) =>
    normalized.includes(k.toLowerCase())
  );
  if (!hasMathOrConcept) {
    return {
      passed: false,
      message: `Almost there! Reference the core bottleneck in your RFC note (e.g. ${scenario.expectedReasoningKeywords
        .slice(0, 3)
        .join(', ')}).`,
    };
  }
  return {
    passed: true,
    message: 'RFC APPROVED: Tradeoff math and architectural defense logged to your Evidence Locker!',
  };
}

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'with', 'that', 'this', 'from', 'into', 'when', 'your',
  'have', 'will', 'each', 'only', 'are', 'not', 'use', 'using', 'used', 'can',
  'how', 'why', 'what', 'which', 'than', 'then', 'they', 'them', 'same', 'one',
  'oru', 'na', 'la', 'kulla', 'panni', 'pannum', 'aagum', 'illa', 'mattum', 'dhaan',
]);

function extractTokens(text: string): Set<string> {
  return new Set(
    text
      .toLowerCase()
      .replace(/[^a-z0-9_+.-]+/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length >= 3 && !STOP_WORDS.has(w))
  );
}

export function evaluateExplanationCoverage(
  explanation: string,
  keyPoints: BilingualString[],
  modelAnswer: BilingualString
): {
  matchedIndices: number[];
  totalPoints: number;
  coverageRatio: number;
} {
  const userTokens = extractTokens(explanation);
  if (userTokens.size === 0) {
    return { matchedIndices: [], totalPoints: Math.max(1, keyPoints.length), coverageRatio: 0 };
  }

  const pointsToCheck = keyPoints.length > 0 ? keyPoints : [modelAnswer];
  const matchedIndices: number[] = [];

  pointsToCheck.forEach((kp, idx) => {
    const kpTokens = extractTokens(`${kp.en} ${kp.ta}`);
    if (kpTokens.size === 0) {
      matchedIndices.push(idx);
      return;
    }
    let hits = 0;
    for (const tok of kpTokens) {
      if (userTokens.has(tok) || [...userTokens].some((u) => u.includes(tok) || tok.includes(u))) {
        hits++;
      }
    }
    if (hits >= 1) {
      matchedIndices.push(idx);
    }
  });

  return {
    matchedIndices,
    totalPoints: pointsToCheck.length,
    coverageRatio: matchedIndices.length / pointsToCheck.length,
  };
}
