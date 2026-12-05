import { describe, it, expect, beforeEach } from 'vitest';
import { createDefaultProfile } from '../storage/adapter';
import { LocalStorageAdapter } from '../storage/local-storage';
import {
  applyDailyStreak,
  normalizeMasteryScore,
  rankFromXP,
  recordMissionCompletion,
} from '../engine/gamification/profile-progression';
import { getConceptNode } from '../content/nodes';

describe('Profile v2 Progression, FSRS, Evidence & Migration', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('normalizes legacy 0-100 mastery scores to 0-1 and recalculates rank on load', () => {
    const legacy = {
      ...createDefaultProfile(),
      xp: 2000,
      rank: 'intern',
      nodeProgress: {
        'p0-terminal-basics': {
          nodeId: 'p0-terminal-basics',
          stepsCompleted: [0, 1, 2, 3, 4, 5, 6, 7],
          masteryScore: 100,
          attempts: 1,
          completedAt: '2026-11-20T00:00:00Z',
        },
      },
    };
    localStorage.setItem('hearthOS-profile', JSON.stringify(legacy));

    const adapter = new LocalStorageAdapter();
    const loaded = adapter.load();
    expect(loaded).not.toBeNull();
    expect(loaded?.nodeProgress['p0-terminal-basics'].masteryScore).toBe(1);
    expect(loaded?.rank).toBe('junior');
    expect(Array.isArray(loaded?.fsrsCards)).toBe(true);
    expect(loaded?.virtualRepo['kadai/cli.py']).toBeDefined();
  });

  it('registers FSRS card, Evidence entry, daily streak, and XP decay on mission completion', () => {
    const node = getConceptNode('p1-variables-references');
    expect(node).not.toBeNull();
    if (!node) return;

    const p0 = createDefaultProfile();
    const afterFirst = recordMissionCompletion(p0, {
      node,
      score: 1.0,
      baseXP: 125,
      learnerCode: 'a = [1]; b = a.copy()',
      now: new Date('2026-12-01T10:00:00Z'),
    });

    expect(afterFirst.xp).toBe(125);
    expect(afterFirst.streak).toBe(1);
    expect(afterFirst.fsrsCards.some((c) => c.nodeId === node.id)).toBe(true);
    expect(afterFirst.evidenceLog.some((e) => e.id === `ev-node-${node.id}`)).toBe(true);
    expect(afterFirst.evidenceLog[0].technicalProof).toContain('b = a.copy()');

    // Second completion on same node applies anti-grind decay (0.4x) and same-day streak does not double count
    const afterSecond = recordMissionCompletion(afterFirst, {
      node,
      score: 1.0,
      baseXP: 125,
      learnerCode: 'a = [1]; b = a.copy()',
      now: new Date('2026-12-01T14:00:00Z'),
    });

    expect(afterSecond.xp).toBe(125 + 50); // 125 * 0.4 = 50
    expect(afterSecond.streak).toBe(1);
    expect(afterSecond.fsrsCards.filter((c) => c.nodeId === node.id)).toHaveLength(1);
  });

  it('protects streak with earned Shield Days when 1 day is missed', () => {
    const profile = {
      ...createDefaultProfile(),
      streak: 5,
      shieldDays: 1,
      lastStreakDate: '2026-12-01',
    };

    const res = applyDailyStreak(profile, '2026-12-03');
    expect(res.streak).toBe(6);
    expect(res.shieldDays).toBe(0);
    expect(rankFromXP(26000)).toBe('sde2-ready');
    expect(normalizeMasteryScore(85)).toBe(0.85);
  });
});
