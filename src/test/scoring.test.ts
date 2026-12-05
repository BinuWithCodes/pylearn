import { describe, it, expect } from 'vitest';
import { calculateMasteryScore } from '../engine/scoring';

describe('Scoring Engine & Mastery Gate Thresholds', () => {
  it('returns clean score 1.0 and first-pass bonus for perfect first attempt', () => {
    const report = calculateMasteryScore({
      attempts: 1,
      hintsUsed: 0,
      isFirstAttemptSuccess: true,
      passMark: 0.85,
    });

    expect(report.score).toBe(1.0);
    expect(report.passed).toBe(true);
    expect(report.earnedXP).toBe(125); // 100 base + 25 bonus
    expect(report.badgeEligible).toBe(true);
  });

  it('deducts 5% per hint used', () => {
    const report = calculateMasteryScore({
      attempts: 1,
      hintsUsed: 2,
      isFirstAttemptSuccess: true,
      passMark: 0.85,
    });

    expect(report.score).toBe(0.9);
    expect(report.passed).toBe(true);
    expect(report.badgeEligible).toBe(false);
  });

  it('deducts 5% per retry attempt', () => {
    const report = calculateMasteryScore({
      attempts: 2,
      hintsUsed: 0,
      isFirstAttemptSuccess: false,
      passMark: 0.85,
    });

    expect(report.score).toBe(0.95);
    expect(report.passed).toBe(true);
  });

  it('fails the mastery gate if score drops below pass mark (0.85)', () => {
    const report = calculateMasteryScore({
      attempts: 3,
      hintsUsed: 3,
      isFirstAttemptSuccess: false,
      passMark: 0.85,
    });

    // 1.0 - 0.15 (hints) - 0.10 (attempts) = 0.75
    expect(report.score).toBe(0.75);
    expect(report.passed).toBe(false);
  });

  it('enforces minimum score floor of 0.70 upon completion', () => {
    const report = calculateMasteryScore({
      attempts: 10,
      hintsUsed: 10,
      isFirstAttemptSuccess: false,
      passMark: 0.85,
    });

    expect(report.score).toBeGreaterThanOrEqual(0.70);
  });
});
