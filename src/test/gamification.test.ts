import { describe, it, expect } from 'vitest';
import { getRankInfo, getProgressToNextTier, calculateAwardedXP } from '../engine/gamification/xp-engine';
import { ALL_BADGES } from '../content/badges';

describe('Gamification Engine & Anti-Grind XP', () => {
  it('correctly maps XP to rank tiers', () => {
    expect(getRankInfo(0).tier).toBe('Intern');
    expect(getRankInfo(1500).tier).toBe('Intern');
    expect(getRankInfo(1501).tier).toBe('Junior Backend Dev');
    expect(getRankInfo(5000).tier).toBe('Junior Backend Dev');
    expect(getRankInfo(5001).tier).toBe('SDE-1');
    expect(getRankInfo(12001).tier).toBe('Senior Track');
    expect(getRankInfo(25001).tier).toBe('SDE-2 Ready (3+ YoE)');
  });

  it('calculates progress percentage to next tier', () => {
    const progress = getProgressToNextTier(750);
    expect(progress.percent).toBe(50);
    expect(progress.xpNeeded).toBe(750);
    expect(progress.nextTier).toBe('Junior Backend Dev');
  });

  it('enforces anti-grind decay on repeated node completions', () => {
    const baseXP = 100;
    const firstAttempt = calculateAwardedXP(baseXP, 0);
    expect(firstAttempt).toBe(100);

    const secondAttempt = calculateAwardedXP(baseXP, 1);
    expect(secondAttempt).toBe(40); // 40% decay

    const thirdAttempt = calculateAwardedXP(baseXP, 2);
    expect(thirdAttempt).toBe(10); // 10% practice only

    const withFocus = calculateAwardedXP(baseXP, 0, true);
    expect(withFocus).toBe(125); // 1.25x focus session multiplier
  });

  it('validates badge catalog definitions', () => {
    expect(ALL_BADGES.length).toBeGreaterThanOrEqual(5);
    const n1Badge = ALL_BADGES.find((b) => b.id === 'badge-n1-slayer');
    expect(n1Badge).toBeDefined();
    expect(n1Badge?.category).toBe('performance');
  });
});
