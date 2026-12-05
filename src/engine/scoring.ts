/**
 * Mastery Scoring & XP Calculation
 * Strictly enforces >= 0.85 pass mark with zero-shame recovery.
 */

export interface ScoringParams {
  attempts: number;
  hintsUsed: number;
  isFirstAttemptSuccess: boolean;
  passMark?: number; // default 0.85
}

export interface ScoreReport {
  score: number; // 0.0 to 1.0
  passed: boolean;
  earnedXP: number;
  badgeEligible: boolean;
}

export function calculateMasteryScore({
  attempts,
  hintsUsed,
  isFirstAttemptSuccess,
  passMark = 0.85,
}: ScoringParams): ScoreReport {
  if (attempts === 0) {
    return { score: 0, passed: false, earnedXP: 0, badgeEligible: false };
  }

  // Base score 1.0
  let rawScore = 1.0;

  // Deduct 5% per hint used (max -15% for 3 hints)
  rawScore -= Math.min(hintsUsed * 0.05, 0.15);

  // Deduct 5% per retry after first attempt (max -10%)
  if (attempts > 1) {
    rawScore -= Math.min((attempts - 1) * 0.05, 0.10);
  }

  // Ensure minimum floor of 0.70 when completed correctly
  const score = Math.max(Math.min(Math.round(rawScore * 100) / 100, 1.0), 0.70);
  const passed = score >= passMark;

  // Base 100 XP scaled by score; bonus 25 XP for first-time clean pass
  let earnedXP = Math.round(100 * score);
  if (isFirstAttemptSuccess && hintsUsed === 0) {
    earnedXP += 25;
  }

  return {
    score,
    passed,
    earnedXP,
    badgeEligible: isFirstAttemptSuccess && hintsUsed === 0,
  };
}
