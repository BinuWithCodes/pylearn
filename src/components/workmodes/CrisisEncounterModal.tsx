import { useState } from 'react';
import { X, Swords, Bug, AlertOctagon, GitPullRequest, History, Scale } from 'lucide-react';
import { BossBattleWindow } from './BossBattleWindow';
import { DebuggingDungeon } from './DebuggingDungeon';
import { IncidentSiren } from './IncidentSiren';
import { CodeReviewDojo } from './CodeReviewDojo';
import { LegacyArchaeology } from './LegacyArchaeology';
import { TradeoffArena } from './TradeoffArena';
import { BOSS_BATTLES } from '../../content/crises/boss-battles';
import { DEBUGGING_DUNGEONS } from '../../content/crises/dungeons';
import { CODE_REVIEW_PRS } from '../../content/crises/code-reviews';
import { ARCHAEOLOGY_MISSIONS } from '../../content/crises/archaeology';
import { TRADEOFF_SCENARIOS } from '../../content/crises/tradeoffs';
import type { LearnerProfile, PhaseId } from '../../storage/adapter';
import {
  appendBadgeUnique,
  appendEvidenceUnique,
  applyDailyStreak,
  deriveNextPhase,
  rankFromXP,
} from '../../engine/gamification/profile-progression';

export type CrisisModeType = 'boss' | 'dungeon' | 'siren' | 'review' | 'archaeology' | 'tradeoff';

interface CrisisEncounterModalProps {
  isOpen: boolean;
  initialMode: CrisisModeType;
  initialId?: string;
  profile: LearnerProfile;
  onUpdateProfile: (updater: (prev: LearnerProfile) => LearnerProfile) => void;
  onClose: () => void;
}

export function CrisisEncounterModal({
  isOpen,
  initialMode,
  initialId,
  profile,
  onUpdateProfile,
  onClose,
}: CrisisEncounterModalProps) {
  const [mode, setMode] = useState<CrisisModeType>(initialMode);
  const [selectedBossId, setSelectedBossId] = useState<string>(
    initialMode === 'boss' && initialId ? initialId : BOSS_BATTLES[0].id
  );
  const [selectedDungeonId, setSelectedDungeonId] = useState<string>(
    initialMode === 'dungeon' && initialId ? initialId : DEBUGGING_DUNGEONS[0].id
  );

  if (!isOpen) return null;

  const activeBoss = BOSS_BATTLES.find((b) => b.id === selectedBossId) ?? BOSS_BATTLES[0];
  const activeDungeon = DEBUGGING_DUNGEONS.find((d) => d.id === selectedDungeonId) ?? DEBUGGING_DUNGEONS[0];

  const handleBossVictory = (badgeId: string, xp: number) => {
    onUpdateProfile((prev) => {
      const alreadyDone = prev.completedCrisisIds.includes(activeBoss.id);
      const awarded = alreadyDone ? Math.round(xp * 0.1) : xp;
      const nextXP = prev.xp + awarded;
      const streakUpdate = applyDailyStreak(prev);
      const nextPhase = deriveNextPhase(prev.currentPhase, activeBoss.phaseId as PhaseId);

      return {
        ...prev,
        xp: nextXP,
        rank: rankFromXP(nextXP),
        currentPhase: nextPhase,
        ...streakUpdate,
        earnedBadges: appendBadgeUnique(prev.earnedBadges, badgeId),
        completedCrisisIds: prev.completedCrisisIds.includes(activeBoss.id)
          ? prev.completedCrisisIds
          : [...prev.completedCrisisIds, activeBoss.id],
        evidenceLog: appendEvidenceUnique(prev.evidenceLog, {
          id: `ev-${activeBoss.id}`,
          title: activeBoss.name,
          category: 'bug-fix',
          timestamp: new Date().toISOString(),
          phaseId: activeBoss.phaseId,
          impactSummary: activeBoss.incidentBrief,
          technicalProof: activeBoss.solutionCode,
          skillsTags: [activeBoss.phaseId, 'Boss Crisis', 'Production Hotfix'],
        }),
      };
    });
  };

  const handleDungeonResolved = () => {
    onUpdateProfile((prev) => {
      const alreadyDone = prev.completedCrisisIds.includes(activeDungeon.id);
      const awarded = alreadyDone ? 20 : 120;
      const nextXP = prev.xp + awarded;
      const streakUpdate = applyDailyStreak(prev);

      return {
        ...prev,
        xp: nextXP,
        rank: rankFromXP(nextXP),
        ...streakUpdate,
        completedCrisisIds: prev.completedCrisisIds.includes(activeDungeon.id)
          ? prev.completedCrisisIds
          : [...prev.completedCrisisIds, activeDungeon.id],
        evidenceLog: appendEvidenceUnique(prev.evidenceLog, {
          id: `ev-${activeDungeon.id}`,
          title: activeDungeon.title,
          category: 'bug-fix',
          timestamp: new Date().toISOString(),
          phaseId: 'P1',
          impactSummary: activeDungeon.symptomReport,
          technicalProof: activeDungeon.verificationCode,
          skillsTags: ['Debugging Dungeon', 'Root Cause'],
        }),
      };
    });
  };

  const handlePostmortemPublished = () => {
    onUpdateProfile((prev) => {
      const crisisId = 'siren-diwali-pool';
      const alreadyDone = prev.completedCrisisIds.includes(crisisId);
      const awarded = alreadyDone ? 25 : 200;
      const nextXP = prev.xp + awarded;
      const streakUpdate = applyDailyStreak(prev);

      return {
        ...prev,
        xp: nextXP,
        rank: rankFromXP(nextXP),
        ...streakUpdate,
        earnedBadges: appendBadgeUnique(prev.earnedBadges, 'badge-outage-hero'),
        completedCrisisIds: prev.completedCrisisIds.includes(crisisId)
          ? prev.completedCrisisIds
          : [...prev.completedCrisisIds, crisisId],
        evidenceLog: appendEvidenceUnique(prev.evidenceLog, {
          id: `ev-${crisisId}`,
          title: {
            en: 'Mitigated SEV-1 Connection Pool Exhaustion & Published Postmortem',
            ta: 'SEV-1 Connection Pool Outage Fix & Blameless Postmortem',
          },
          category: 'outage-postmortem',
          timestamp: new Date().toISOString(),
          phaseId: 'P9',
          impactSummary: {
            en: 'Triaged 5,000 RPS spike via circuit breaker and online B-Tree index migration, restoring P95 latency to 12ms.',
            ta: 'Circuit breaker matrum B-Tree index moolam server P95 latency 12ms-ku restore panniyachu.',
          },
          technicalProof: 'CREATE INDEX CONCURRENTLY idx_orders_cust ON orders(customer_id);',
          skillsTags: ['Incident Response', 'B-Tree Index', 'Postmortem'],
        }),
      };
    });
    onClose();
  };

  const handleReviewSubmitted = (prId: string) => {
    const pr = CODE_REVIEW_PRS.find((p) => p.id === prId);
    if (!pr) return;

    onUpdateProfile((prev) => {
      const crisisId = `review-${pr.id}`;
      const alreadyDone = prev.completedCrisisIds.includes(crisisId);
      const awarded = alreadyDone ? 15 : 100;
      const nextXP = prev.xp + awarded;
      const streakUpdate = applyDailyStreak(prev);

      return {
        ...prev,
        xp: nextXP,
        rank: rankFromXP(nextXP),
        ...streakUpdate,
        completedCrisisIds: prev.completedCrisisIds.includes(crisisId)
          ? prev.completedCrisisIds
          : [...prev.completedCrisisIds, crisisId],
        evidenceLog: appendEvidenceUnique(prev.evidenceLog, {
          id: `ev-${crisisId}`,
          title: pr.title,
          category: 'code-review',
          timestamp: new Date().toISOString(),
          phaseId: 'P1',
          impactSummary: pr.rubricAdvice,
          technicalProof: pr.diffCode,
          skillsTags: ['Code Review', ...pr.antipatternsPresent],
        }),
      };
    });
  };

  const handleRefactorMastered = (missionId: string) => {
    const mission = ARCHAEOLOGY_MISSIONS.find((m) => m.id === missionId);
    if (!mission) return;

    onUpdateProfile((prev) => {
      const crisisId = `arch-${mission.id}`;
      const alreadyDone = prev.completedCrisisIds.includes(crisisId);
      const awarded = alreadyDone ? 20 : 140;
      const nextXP = prev.xp + awarded;
      const streakUpdate = applyDailyStreak(prev);

      return {
        ...prev,
        xp: nextXP,
        rank: rankFromXP(nextXP),
        ...streakUpdate,
        completedCrisisIds: prev.completedCrisisIds.includes(crisisId)
          ? prev.completedCrisisIds
          : [...prev.completedCrisisIds, crisisId],
        evidenceLog: appendEvidenceUnique(prev.evidenceLog, {
          id: `ev-${crisisId}`,
          title: mission.title,
          category: 'bug-fix',
          timestamp: new Date().toISOString(),
          phaseId: mission.phaseId,
          impactSummary: mission.contextBrief,
          technicalProof: mission.cleanReferenceCode,
          skillsTags: ['Legacy Archaeology', 'Characterization Tests', 'Refactor'],
        }),
      };
    });
  };

  const handleRfcPublished = (rfcId: string, chosenOption: 'A' | 'B', justification: string) => {
    const scenario = TRADEOFF_SCENARIOS.find((s) => s.id === rfcId);
    if (!scenario) return;

    onUpdateProfile((prev) => {
      const crisisId = `rfc-${scenario.id}`;
      const alreadyDone = prev.completedCrisisIds.includes(crisisId);
      const awarded = alreadyDone ? 20 : 150;
      const nextXP = prev.xp + awarded;
      const streakUpdate = applyDailyStreak(prev);

      return {
        ...prev,
        xp: nextXP,
        rank: rankFromXP(nextXP),
        ...streakUpdate,
        completedCrisisIds: prev.completedCrisisIds.includes(crisisId)
          ? prev.completedCrisisIds
          : [...prev.completedCrisisIds, crisisId],
        evidenceLog: appendEvidenceUnique(prev.evidenceLog, {
          id: `ev-${crisisId}`,
          title: scenario.title,
          category: 'architecture-rfc',
          timestamp: new Date().toISOString(),
          phaseId: scenario.phaseId,
          impactSummary: scenario.staffSummary,
          technicalProof: `Chosen Option ${chosenOption}: ${justification}`,
          skillsTags: ['RFC', 'Architecture Tradeoffs', 'Capacity Math'],
        }),
      };
    });
  };

  const tabs: { id: CrisisModeType; label: string; icon: typeof Swords }[] = [
    { id: 'boss', label: 'Boss Battles', icon: Swords },
    { id: 'dungeon', label: 'Debugging Dungeon', icon: Bug },
    { id: 'siren', label: 'Incident Siren', icon: AlertOctagon },
    { id: 'review', label: 'Code Review Dojo', icon: GitPullRequest },
    { id: 'archaeology', label: 'Legacy Archaeology', icon: History },
    { id: 'tradeoff', label: 'Tradeoff Arena', icon: Scale },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="HearthOS Engineering Crisis & Work Modes"
      className="fixed inset-0 top-11 z-modal bg-surface-desktop/85 backdrop-blur-md flex flex-col p-2.5 sm:p-5 overflow-hidden"
    >
      <div className="w-full max-w-5xl mx-auto flex-1 bg-surface-panel border border-surface-border rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Top Mode Bar */}
        <div className="px-3 sm:px-4 py-2 sm:py-2.5 bg-surface-panel-alt border-b border-surface-border flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 min-w-0 flex-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = mode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setMode(tab.id)}
                  className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-code transition-colors shrink-0 whitespace-nowrap ${
                    isActive
                      ? 'bg-led-violet/20 border border-led-violet text-led-violet font-bold'
                      : 'bg-surface-desktop border border-surface-border text-text-secondary hover:text-text-primary'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-panel-hover transition-colors"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Active Work Mode Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {mode === 'boss' && (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2 max-w-4xl mx-auto">
                {BOSS_BATTLES.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setSelectedBossId(b.id)}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-code transition-colors ${
                      b.id === activeBoss.id
                        ? 'bg-led-violet/15 border-led-violet text-led-violet font-bold'
                        : 'bg-surface-desktop border-surface-border text-text-secondary hover:text-text-primary'
                    }`}
                  >
                    [{b.phaseId}] {b.name.en}
                    {profile.completedCrisisIds.includes(b.id) ? ' ✓' : ''}
                  </button>
                ))}
              </div>
              <BossBattleWindow
                key={activeBoss.id}
                boss={activeBoss}
                onVictory={handleBossVictory}
              />
            </div>
          )}

          {mode === 'dungeon' && (
            <div className="space-y-4">
              {DEBUGGING_DUNGEONS.length > 1 && (
                <div className="flex flex-wrap gap-2 max-w-3xl mx-auto">
                  {DEBUGGING_DUNGEONS.map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setSelectedDungeonId(d.id)}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-code ${
                        d.id === activeDungeon.id
                          ? 'bg-led-amber/15 border-led-amber text-led-amber font-bold'
                          : 'bg-surface-desktop border-surface-border text-text-secondary'
                      }`}
                    >
                      {d.title.en}
                    </button>
                  ))}
                </div>
              )}
              <DebuggingDungeon
                key={activeDungeon.id}
                dungeon={activeDungeon}
                onResolved={handleDungeonResolved}
              />
            </div>
          )}

          {mode === 'siren' && (
            <IncidentSiren onPostmortemPublished={handlePostmortemPublished} />
          )}

          {mode === 'review' && (
            <CodeReviewDojo onReviewSubmitted={handleReviewSubmitted} />
          )}

          {mode === 'archaeology' && (
            <LegacyArchaeology onRefactorMastered={handleRefactorMastered} />
          )}

          {mode === 'tradeoff' && (
            <TradeoffArena onRfcPublished={handleRfcPublished} />
          )}
        </div>
      </div>
    </div>
  );
}
