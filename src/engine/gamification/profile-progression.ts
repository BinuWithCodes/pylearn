import type { LearnerProfile, PhaseId, Rank } from '../../storage/adapter';
import type { EvidenceEntry, RankTier } from './types';
import { calculateAwardedXP, getRankInfo } from './xp-engine';
import { fsrsEngine, type FlashCard } from '../fsrs';
import type { ConceptNode } from '../../content/types';
import { curriculumMap } from '../../content/curriculum-map';

const TIER_TO_RANK: Record<RankTier, Rank> = {
  Intern: 'intern',
  'Junior Backend Dev': 'junior',
  'SDE-1': 'sde1',
  'Senior Track': 'senior-track',
  'SDE-2 Ready (3+ YoE)': 'sde2-ready',
};

const PHASE_ORDER: PhaseId[] = ['P0', 'P1', 'P2', 'P3', 'P4', 'P5', 'P6', 'P7', 'P8', 'P9', 'P10', 'P11', 'P12'];

export function rankFromXP(xp: number): Rank {
  return TIER_TO_RANK[getRankInfo(xp).tier] ?? 'intern';
}

export function normalizeMasteryScore(score: number): number {
  if (Number.isNaN(score) || score < 0) return 0;
  return score > 1 ? Math.min(1, score / 100) : Math.min(1, score);
}

export function isFocusMultiplierActive(profile: LearnerProfile, now: Date = new Date()): boolean {
  if (!profile.activeFocusUntil) return false;
  return new Date(profile.activeFocusUntil).getTime() > now.getTime();
}

/**
 * Updates daily streak ethically using earned Shield Days.
 * Increments at most once per calendar day (UTC date key).
 * Awards 1 Shield Day every 5 consecutive streak days (capped at 3).
 */
export function applyDailyStreak(
  profile: LearnerProfile,
  todayDateStr: string = new Date().toISOString().slice(0, 10)
): Pick<LearnerProfile, 'streak' | 'shieldDays' | 'lastStreakDate'> {
  const prevDate = profile.lastStreakDate;
  if (!prevDate) {
    return {
      streak: Math.max(1, profile.streak),
      shieldDays: profile.shieldDays,
      lastStreakDate: todayDateStr,
    };
  }

  if (prevDate === todayDateStr) {
    return {
      streak: profile.streak,
      shieldDays: profile.shieldDays,
      lastStreakDate: prevDate,
    };
  }

  const msPerDay = 86400000;
  const diffDays = Math.round(
    (new Date(`${todayDateStr}T00:00:00Z`).getTime() - new Date(`${prevDate}T00:00:00Z`).getTime()) / msPerDay
  );

  let nextStreak = profile.streak;
  let nextShields = profile.shieldDays;

  if (diffDays <= 1) {
    nextStreak += 1;
  } else if (diffDays === 2 && nextShields > 0) {
    // 1 missed day covered gently by a Shield Day
    nextShields -= 1;
    nextStreak += 1;
  } else {
    nextStreak = 1;
  }

  // Earn a Shield Day every 5 consecutive active days (max 3)
  if (nextStreak > 0 && nextStreak % 5 === 0 && nextShields < 3) {
    nextShields += 1;
  }

  return {
    streak: nextStreak,
    shieldDays: nextShields,
    lastStreakDate: todayDateStr,
  };
}

export function appendEvidenceUnique(existing: EvidenceEntry[], entry: EvidenceEntry): EvidenceEntry[] {
  if (existing.some((e) => e.id === entry.id)) {
    return existing.map((e) => (e.id === entry.id ? entry : e));
  }
  return [entry, ...existing];
}

export function appendBadgeUnique(existing: string[], badgeId: string): string[] {
  if (!badgeId || existing.includes(badgeId)) return existing;
  return [...existing, badgeId];
}

export function registerNodeFsrsCard(existing: FlashCard[], node: ConceptNode): FlashCard[] {
  const cardId = `fsrs-${node.id}`;
  if (existing.some((c) => c.id === cardId || c.nodeId === node.id)) {
    return existing;
  }
  const newCard = fsrsEngine.createNewCard(
    cardId,
    node.id,
    node.fsrsCard.front.en,
    node.fsrsCard.back.en,
    node.fsrsCard.front.ta || node.concept.tanglishCard.ta
  );
  return [...existing, newCard];
}

export function deriveNextPhase(currentPhase: PhaseId, completedPhaseId: PhaseId): PhaseId {
  const currIdx = PHASE_ORDER.indexOf(currentPhase);
  const completedIdx = PHASE_ORDER.indexOf(completedPhaseId);
  const nextIdx = Math.min(PHASE_ORDER.length - 1, Math.max(currIdx, completedIdx + 1));
  return PHASE_ORDER[nextIdx] ?? currentPhase;
}

export function recordMissionCompletion(
  prev: LearnerProfile,
  params: {
    node: ConceptNode;
    score: number;
    baseXP: number;
    learnerCode?: string;
    now?: Date;
  }
): LearnerProfile {
  const now = params.now ?? new Date();
  const normalizedScore = normalizeMasteryScore(params.score);
  const existingProg = prev.nodeProgress[params.node.id];
  const prevCompletions = existingProg && normalizeMasteryScore(existingProg.masteryScore) >= 0.85
    ? existingProg.attempts
    : 0;

  const hasFocus = isFocusMultiplierActive(prev, now);
  const awardedXP = calculateAwardedXP(params.baseXP, prevCompletions, hasFocus);
  const nextXP = prev.xp + awardedXP;
  const nextRank = rankFromXP(nextXP);
  const streakUpdate = applyDailyStreak(prev, now.toISOString().slice(0, 10));

  const nextNodeProgress = {
    ...prev.nodeProgress,
    [params.node.id]: {
      nodeId: params.node.id,
      stepsCompleted: [0, 1, 2, 3, 4, 5, 6, 7],
      masteryScore: Math.max(normalizeMasteryScore(existingProg?.masteryScore ?? 0), normalizedScore),
      attempts: (existingProg?.attempts ?? 0) + 1,
      completedAt: now.toISOString(),
    },
  };

  const nextFsrsCards = registerNodeFsrsCard(prev.fsrsCards ?? [], params.node);

  const evidenceEntry: EvidenceEntry = {
    id: `ev-node-${params.node.id}`,
    title: params.node.title,
    category: params.node.phase === 'P4' ? 'performance-benchmark' : 'bug-fix',
    timestamp: now.toISOString(),
    phaseId: params.node.phase,
    impactSummary: {
      en: `${params.node.kadaiTieIn} (Mastery ${Math.round(normalizedScore * 100)}%)`,
      ta: `${params.node.kadaiTieIn} (${Math.round(normalizedScore * 100)}% mastery)`,
    },
    technicalProof: (params.learnerCode && params.learnerCode.trim()) || params.node.freeCode.solution || params.node.workedExample.code,
    skillsTags: params.node.tags.slice(0, 4),
  };

  const nextEvidence = appendEvidenceUnique(prev.evidenceLog ?? [], evidenceEntry);

  // Check if all nodes in the node's phase are now mastered -> advance currentPhase
  let nextPhase = prev.currentPhase;
  const phaseCfg = curriculumMap.phases.find((p) => p.id === params.node.phase);
  if (phaseCfg) {
    const allPhaseMastered = phaseCfg.nodes.every((n) => {
      const p = nextNodeProgress[n.id];
      return p && normalizeMasteryScore(p.masteryScore) >= 0.85;
    });
    if (allPhaseMastered) {
      nextPhase = deriveNextPhase(prev.currentPhase, params.node.phase);
    }
  }

  return {
    ...prev,
    xp: nextXP,
    rank: nextRank,
    currentPhase: nextPhase,
    ...streakUpdate,
    nodeProgress: nextNodeProgress,
    fsrsCards: nextFsrsCards,
    evidenceLog: nextEvidence,
  };
}
