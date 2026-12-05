import { Award, CheckCircle2, Flame, Shield, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../i18n';
import { ui } from '../../i18n/strings/ui';
import { RankBadge } from '../ui';
import type { LearnerProfile } from '../../storage/adapter';
import { curriculumMap } from '../../content/curriculum-map';

interface ProgressSummaryProps {
  profile: LearnerProfile;
  onOpenCurriculum?: () => void;
  onOpenEvidence?: () => void;
}

export function ProgressSummary({ profile, onOpenCurriculum, onOpenEvidence }: ProgressSummaryProps) {
  const { t } = useLanguage();

  const currentPhaseConfig = curriculumMap.phases.find((p) => p.id === profile.currentPhase);
  const totalMastered = Object.values(profile.nodeProgress).filter(
    (np) => np.masteryScore >= 0.85
  ).length;

  const totalCampaignNodes = curriculumMap.totalNodes;
  const progressPercent = Math.round((totalMastered / (totalCampaignNodes || 1)) * 100);
  const latestEvidence = profile.evidenceLog[profile.evidenceLog.length - 1];

  return (
    <section className="bg-surface-panel border border-surface-border rounded-lg overflow-hidden">
      <div className="px-4 py-3 border-b border-surface-border flex items-center justify-between bg-surface-panel-alt/50">
        <span className="text-[11px] font-code uppercase tracking-wider text-text-muted">
          Engineer Dossier
        </span>
        <RankBadge rank={profile.rank} />
      </div>

      <div className="p-4 space-y-4">
        {/* Compact 2x2 Metrics Grid */}
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={onOpenCurriculum}
            className="p-3 rounded-md bg-surface-panel-alt/70 border border-surface-border text-left hover:border-surface-border-hover transition-colors"
          >
            <div className="text-[10px] font-code uppercase text-text-muted">
              {t(ui.dashboard.nodesCompleted)}
            </div>
            <div className="text-lg font-bold font-code text-text-primary mt-0.5 tabular-nums">
              {totalMastered}
              <span className="text-xs font-normal text-text-muted"> / {totalCampaignNodes}</span>
            </div>
          </button>

          <div className="p-3 rounded-md bg-surface-panel-alt/70 border border-surface-border">
            <div className="text-[10px] font-code uppercase text-text-muted">
              {t(ui.dashboard.currentPhase)}
            </div>
            <div className="text-xs font-semibold text-text-primary mt-1 leading-snug line-clamp-2">
              {currentPhaseConfig ? `${currentPhaseConfig.id}: ${t(currentPhaseConfig.title)}` : profile.currentPhase}
            </div>
          </div>

          <div className="p-3 rounded-md bg-surface-panel-alt/70 border border-surface-border">
            <div className="text-[10px] font-code uppercase text-text-muted">Streak &amp; Shields</div>
            <div className="flex items-center gap-2 mt-1 font-code text-sm font-bold text-led-amber">
              <span className="inline-flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 fill-led-amber" />
                {profile.streak}d
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-led-cyan font-normal">
                <Shield className="w-3 h-3" />
                {profile.shieldDays}
              </span>
            </div>
          </div>

          <div className="p-3 rounded-md bg-surface-panel-alt/70 border border-surface-border">
            <div className="text-[10px] font-code uppercase text-text-muted">Badges &amp; Focus</div>
            <div className="flex items-center gap-2 mt-1 font-code text-sm font-bold text-text-primary">
              <span className="inline-flex items-center gap-1 text-led-emerald">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {profile.earnedBadges.length}
              </span>
              <span className="text-xs font-normal text-text-muted">
                • {profile.focusSessionsCompleted} focus
              </span>
            </div>
          </div>
        </div>

        {/* SDE-2 Progress Bar */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-code">
            <span className="text-text-muted">Campaign Mastery</span>
            <span className="text-text-primary font-semibold">{progressPercent}% → 3+ YoE SDE-2</span>
          </div>
          <div className="w-full bg-surface-panel-alt h-2 rounded-full overflow-hidden border border-surface-border">
            <div
              className="bg-brand-copper h-full rounded-full transition-all duration-500"
              style={{ width: `${Math.max(progressPercent, 3)}%` }}
            />
          </div>
        </div>

        {/* Latest Evidence Locker Proof */}
        <div className="pt-2 border-t border-surface-border flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <Award className="w-4 h-4 text-led-violet shrink-0" />
            <span className="text-xs text-text-secondary truncate">
              {latestEvidence
                ? (typeof latestEvidence.title === 'string' ? latestEvidence.title : t(latestEvidence.title))
                : 'Complete your first mission to log career proof'}
            </span>
          </div>
          {onOpenEvidence && (
            <button
              type="button"
              onClick={onOpenEvidence}
              className="inline-flex items-center gap-0.5 text-[11px] font-code text-led-cyan hover:underline shrink-0"
            >
              <span>Locker</span>
              <ArrowUpRight className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
