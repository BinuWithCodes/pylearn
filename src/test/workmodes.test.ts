import { describe, it, expect } from 'vitest';
import { BOSS_BATTLES } from '../content/crises/boss-battles';
import { CODE_REVIEW_PRS } from '../content/crises/code-reviews';
import { SPRINT_TICKETS } from '../content/crises/inbox-tickets';
import { ARCHAEOLOGY_MISSIONS } from '../content/crises/archaeology';
import { TRADEOFF_SCENARIOS } from '../content/crises/tradeoffs';
import {
  evaluateCodeReview,
  evaluateTradeoffDefense,
  evaluateExplanationCoverage,
} from '../engine/workmodes-evaluators';

describe('3+ YoE Work Modes & Crisis Scenarios', () => {
  it('loads grounded crisis boss battles', () => {
    expect(BOSS_BATTLES.length).toBeGreaterThanOrEqual(2);

    const mutableBoss = BOSS_BATTLES.find((b) => b.id === 'boss-p1-mutable-meltdown');
    expect(mutableBoss).toBeDefined();
    expect(mutableBoss?.phaseId).toBe('P1');
    expect(mutableBoss?.initialHp).toBe(100);
    expect(mutableBoss?.starterCode).toContain('initial_items=[]');

    const doubleSpendBoss = BOSS_BATTLES.find((b) => b.id === 'boss-p4-double-spend');
    expect(doubleSpendBoss).toBeDefined();
    expect(doubleSpendBoss?.phaseId).toBe('P4');
  });

  it('validates code review PR scenarios, constructive tone, and fix reasoning', () => {
    expect(CODE_REVIEW_PRS.length).toBeGreaterThanOrEqual(5);

    const pr104 = CODE_REVIEW_PRS.find((p) => p.id === 'pr-104-fastapi-cart')!;
    expect(pr104.antipatternsPresent).toContain('mutable-default');

    // Rejects toxic tone even if tag is right
    const unkind = evaluateCodeReview(pr104, ['mutable-default'], 'This code is stupid, use None.');
    expect(unkind.approved).toBe(false);

    // Rejects missing technical fix keyword
    const vague = evaluateCodeReview(pr104, ['mutable-default'], 'Please fix this bug soon.');
    expect(vague.approved).toBe(false);

    // Approves constructive + concrete fix
    const good = evaluateCodeReview(
      pr104,
      ['mutable-default'],
      'Suggest changing items=[] to items=None so guest carts are never shared.'
    );
    expect(good.approved).toBe(true);
  });

  it('validates sprint tickets with interactive clarifying questions', () => {
    expect(SPRINT_TICKETS.length).toBeGreaterThanOrEqual(3);
    const scopedTicket = SPRINT_TICKETS.find((t) => (t.clarifyingQuestions?.length ?? 0) > 0);
    expect(scopedTicket).toBeDefined();
  });

  it('validates Legacy Code Archaeology and Tradeoff Arena RFC evaluation', () => {
    expect(ARCHAEOLOGY_MISSIONS.length).toBeGreaterThanOrEqual(2);
    expect(TRADEOFF_SCENARIOS.length).toBeGreaterThanOrEqual(2);

    const rfc = TRADEOFF_SCENARIOS[0];
    const metrics = rfc.computeMetrics(500000);
    expect(metrics.optionBLatencyMs).toBeLessThan(metrics.optionALatencyMs);

    const badRfc = evaluateTradeoffDefense(rfc, 'A', 'Offset looks easier to write right now.');
    expect(badRfc.passed).toBe(false);

    const goodRfc = evaluateTradeoffDefense(
      rfc,
      'B',
      'Cursor pagination uses our B-Tree index in O(log N) instead of scanning skipped offset rows.'
    );
    expect(goodRfc.passed).toBe(true);
  });

  it('evaluates Step 6 bilingual explanation coverage accurately', () => {
    const cov = evaluateExplanationCoverage(
      'In Python variables point to heap objects so aliasing shares one list.',
      [
        { en: 'Variables point to heap objects', ta: 'Heap objects-a point pannum' },
        { en: 'Aliasing shares the same object', ta: 'Aliasing ore object share pannum' },
      ],
      { en: 'Variables point to objects on the heap.', ta: 'Heap reference' }
    );
    expect(cov.matchedIndices.length).toBe(2);
    expect(cov.coverageRatio).toBe(1);
  });
});
