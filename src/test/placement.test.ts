import { describe, it, expect } from 'vitest';
import { ONBOARDING_DIAGNOSTIC, evaluateDiagnostic, PHASE_TEST_OUTS } from '../engine/placement';

describe('Onboarding Placement & Test-Out Engine', () => {
  it('loads diagnostic questions for P0 and P1', () => {
    expect(ONBOARDING_DIAGNOSTIC.length).toBeGreaterThanOrEqual(3);
    const p0Questions = ONBOARDING_DIAGNOSTIC.filter((q) => q.phaseTarget === 'P0');
    const p1Questions = ONBOARDING_DIAGNOSTIC.filter((q) => q.phaseTarget === 'P1');
    expect(p0Questions.length).toBeGreaterThan(0);
    expect(p1Questions.length).toBeGreaterThan(0);
  });

  it('awards full XP and passes P0 and P1 when all answers are correct', () => {
    const answers: Record<string, string> = {
      'diag-p0-git': 'opt-b', // correct
      'diag-p1-mutability': 'opt-b', // correct
      'diag-p1-dict-hash': 'opt-b', // correct
    };

    const result = evaluateDiagnostic(answers);
    expect(result.scorePercent).toBe(100);
    expect(result.p0Passed).toBe(true);
    expect(result.p1Passed).toBe(true);
    expect(result.totalXpAwarded).toBe(3700);
  });

  it('keeps learner on P0 if P0 diagnostic fails', () => {
    const answers: Record<string, string> = {
      'diag-p0-git': 'opt-a', // wrong
      'diag-p1-mutability': 'opt-b', // correct
      'diag-p1-dict-hash': 'opt-b', // correct
    };

    const result = evaluateDiagnostic(answers);
    expect(result.p0Passed).toBe(false);
    expect(result.p1Passed).toBe(true);
    expect(result.totalXpAwarded).toBe(2500);
  });

  it('verifies phase test-out exam configurations', () => {
    const p0Test = PHASE_TEST_OUTS['P0'];
    expect(p0Test).toBeDefined();
    expect(p0Test.passingScorePercent).toBe(85);
    expect(p0Test.timeLimitMinutes).toBe(15);
  });
});
