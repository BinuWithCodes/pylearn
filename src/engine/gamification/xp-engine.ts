import type { RankTier, RankInfo } from './types';

export const RANK_TIERS: RankInfo[] = [
  {
    tier: 'Intern',
    minXP: 0,
    maxXP: 1500,
    nextTier: 'Junior Backend Dev',
    badge: 'INTERN',
    description: {
      en: 'First day at Hearthstack Labs. Learning CLI, git internals, and Python basics.',
      ta: 'Hearthstack Labs-la modhal naal. CLI, git, matrum Python basics kathukuringa.',
    },
  },
  {
    tier: 'Junior Backend Dev',
    minXP: 1501,
    maxXP: 5000,
    nextTier: 'SDE-1',
    badge: 'JUNIOR_DEV',
    description: {
      en: 'Writing clean Python modules, handling exceptions, and modeling HTTP routes.',
      ta: 'Clean Python modules, exception handling, matrum HTTP routes create panringa.',
    },
  },
  {
    tier: 'SDE-1',
    minXP: 5001,
    maxXP: 12000,
    nextTier: 'Senior Track',
    badge: 'SDE_1',
    description: {
      en: 'Shipping FastAPI/Django endpoints, schema migrations, and indexing SQL databases.',
      ta: 'FastAPI/Django APIs, migrations, matrum SQL indexing ship panringa.',
    },
  },
  {
    tier: 'Senior Track',
    minXP: 12001,
    maxXP: 25000,
    nextTier: 'SDE-2 Ready (3+ YoE)',
    badge: 'SENIOR_TRACK',
    description: {
      en: 'Architecting async workers, redis caching, and defending against security exploits.',
      ta: 'Async queues, Redis caching, matrum security vulnerabilities fix panringa.',
    },
  },
  {
    tier: 'SDE-2 Ready (3+ YoE)',
    minXP: 25001,
    maxXP: Infinity,
    badge: 'SDE_2_READY',
    description: {
      en: 'Staff-level backend rigor. Handling 100x traffic storms and distributed systems.',
      ta: '3+ YoE SDE-2 mastery. High-traffic scaling matrum distributed systems lead panringa.',
    },
  },
];

export function getRankInfo(xp: number): RankInfo {
  for (const info of RANK_TIERS) {
    if (xp >= info.minXP && xp <= info.maxXP) {
      return info;
    }
  }
  return RANK_TIERS[RANK_TIERS.length - 1];
}

export function getProgressToNextTier(xp: number): { percent: number; xpNeeded: number; nextTier?: RankTier } {
  const currentRank = getRankInfo(xp);
  if (!currentRank.nextTier || currentRank.maxXP === Infinity) {
    return { percent: 100, xpNeeded: 0 };
  }

  const range = currentRank.maxXP - currentRank.minXP;
  const progressInTier = Math.max(0, xp - currentRank.minXP);
  const percent = Math.min(100, Math.round((progressInTier / range) * 100));
  const xpNeeded = Math.max(0, currentRank.maxXP - xp);

  return { percent, xpNeeded, nextTier: currentRank.nextTier };
}

/**
 * Calculates XP earned with anti-grind decay.
 * 1st completion: 100% XP
 * 2nd completion: 40% XP
 * 3rd+ completion: 10% XP (practice only)
 */
export function calculateAwardedXP(baseXP: number, completionCount: number, hasFocusMultiplier: boolean = false): number {
  let decayFactor = 1.0;
  if (completionCount === 1) {
    decayFactor = 0.4;
  } else if (completionCount >= 2) {
    decayFactor = 0.1;
  }

  let finalXP = Math.round(baseXP * decayFactor);
  if (hasFocusMultiplier) {
    finalXP = Math.round(finalXP * 1.25);
  }

  return Math.max(5, finalXP);
}
