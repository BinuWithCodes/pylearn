import {
  Play,
  ArrowRight,
  Brain,
  ShieldAlert,
  PlaySquare,
  Terminal,
  Compass,
  Map,
  CheckCircle2,
  Lock,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '../../i18n';
import { ui } from '../../i18n/strings/ui';
import { Button } from '../ui';
import { KadaiStatusCard } from './KadaiStatusCard';
import { ProgressSummary } from './ProgressSummary';
import type { LearnerProfile } from '../../storage/adapter';
import type { AppId } from '../hearthOS/types';
import type { CrisisModeType } from '../workmodes/CrisisEncounterModal';
import { curriculumMap } from '../../content/curriculum-map';
import { SPRINT_TICKETS } from '../../content/crises/inbox-tickets';

interface DashboardProps {
  profile: LearnerProfile;
  dueStandupCount?: number;
  onOpenApp: (appId: AppId) => void;
  onOpenMission?: (nodeId?: string) => void;
  onOpenCurriculum?: () => void;
  onOpenStandup?: () => void;
  onOpenCrisis?: (mode: CrisisModeType) => void;
  onOpenPlacement?: () => void;
  onOpenTour?: () => void;
}

export function Dashboard({
  profile,
  dueStandupCount = 2,
  onOpenApp,
  onOpenMission,
  onOpenCurriculum,
  onOpenStandup,
  onOpenCrisis,
  onOpenPlacement,
  onOpenTour,
}: DashboardProps) {
  const { t, language } = useLanguage();

  const currentPhase = curriculumMap.phases.find((p) => p.id === profile.currentPhase) ?? curriculumMap.phases[0];
  const uncompletedNode = currentPhase?.nodes.find(
    (n) => !profile.nodeProgress[n.id] || (profile.nodeProgress[n.id].masteryScore || 0) < 0.85
  );
  const nextNode = uncompletedNode || currentPhase?.nodes[0];
  const totalMastered = Object.values(profile.nodeProgress).filter(
    (np) => (np.masteryScore || 0) >= 0.85 || (np.masteryScore || 0) >= 85
  ).length;
  const isStarted = totalMastered > 0 || Object.keys(profile.nodeProgress).length > 0;

  const activeTicket =
    SPRINT_TICKETS.find((tk) => (profile.ticketStates[tk.id] ?? tk.status) !== 'done') ?? SPRINT_TICKETS[0];

  const handleStartOrResume = () => {
    if (onOpenMission && nextNode) {
      onOpenMission(nextNode.id);
    } else {
      onOpenApp('constellation');
    }
  };

  return (
    <div className="space-y-6">
      {/* Main 2-Column Asymmetric Cockpit */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* LEFT (~62% = 7 cols): Active Mission Hero + Daily Sprint + 13-Phase Strip */}
        <div className="lg:col-span-7 space-y-5">
          {/* Active Mission Focus Panel */}
          <section
            data-tour-target="tour-hero"
            className="bg-surface-panel border border-surface-border rounded-lg overflow-hidden"
          >
            <div className="border-l-4 border-brand-copper p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 text-[11px] font-code text-brand-copper uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-brand-copper animate-pulse" />
                  <span>Hearthstack Studio • Intern #1</span>
                </div>
                {nextNode && (
                  <span className="text-[11px] font-code text-text-muted px-2 py-0.5 rounded bg-surface-panel-alt border border-surface-border">
                    {nextNode.phase} • ~{nextNode.estimatedMinutes}m
                  </span>
                )}
              </div>

              <div className="space-y-1.5">
                <h1 className="text-xl sm:text-2xl font-bold text-text-primary tracking-tight font-ui">
                  {nextNode ? t(nextNode.title) : t(ui.dashboard.welcomeBack)}
                </h1>
                <p className="text-xs sm:text-sm text-text-secondary leading-relaxed font-ui max-w-2xl">
                  {nextNode
                    ? nextNode.kadaiTieIn
                    : `${t(ui.dashboard.tagline)} — ${profile.displayName} building Kadai quick-commerce backend.`}
                </p>
              </div>

              {/* Zero-Shame Tagline & Bilingual Tip for Brand-New Learners */}
              {totalMastered === 0 && (
                <div className="p-3 rounded-md bg-surface-panel-alt border border-surface-border text-xs text-text-secondary flex items-start gap-2.5">
                  <Sparkles className="w-4 h-4 text-led-amber shrink-0 mt-0.5" />
                  <p className="leading-relaxed">
                    {language === 'ta'
                      ? 'Zero coding experience? Bayapadaadhinga! Play-first visuals + Tanglish intuition + "Not yet" hints udan unga speed-la kaththukalam.'
                      : 'New to backend coding? Every mission starts with an interactive visual, plain English & Tanglish analogies, and zero-shame "Not yet" hints.'}
                  </p>
                </div>
              )}

              <div data-tour-target="tour-start-mission" className="flex flex-wrap items-center gap-2 pt-1">
                <Button
                  variant="primary"
                  size="md"
                  icon={<Play className="w-4 h-4 fill-current" />}
                  onClick={handleStartOrResume}
                  className="whitespace-nowrap"
                >
                  {isStarted ? t(ui.dashboard.resume) : t(ui.dashboard.startMission)}
                </Button>

                <Button
                  variant="secondary"
                  size="md"
                  onClick={() => (onOpenCurriculum ? onOpenCurriculum() : onOpenApp('constellation'))}
                  className="whitespace-nowrap"
                >
                  {t(ui.curriculum.viewCurriculum)}
                </Button>

                <div className="flex items-center gap-2 flex-wrap">
                  {onOpenPlacement && (
                    <button
                      type="button"
                      onClick={onOpenPlacement}
                      className="inline-flex items-center gap-1 px-2 py-1.5 text-xs font-code text-text-muted hover:text-led-cyan transition-colors whitespace-nowrap"
                    >
                      <Compass className="w-3.5 h-3.5" />
                      <span>Test-Out</span>
                    </button>
                  )}

                  {onOpenTour && (
                    <button
                      type="button"
                      onClick={onOpenTour}
                      className="inline-flex items-center gap-1 px-2 py-1.5 text-xs font-code text-text-muted hover:text-led-emerald transition-colors whitespace-nowrap"
                    >
                      <Map className="w-3.5 h-3.5" />
                      <span>Full App Tour</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* Today's Engineering Sprint — Compact 3-Row Operational List */}
          <section
            data-tour-target="tour-stations"
            className="bg-surface-panel border border-surface-border rounded-lg divide-y divide-surface-border"
          >
            <div className="px-4 py-2.5 flex items-center justify-between bg-surface-panel-alt/50">
              <span className="text-[11px] font-code uppercase tracking-wider text-text-muted">
                Today&apos;s Engineering Queue
              </span>
              <span className="text-[11px] font-code text-text-muted">3 active tracks</span>
            </div>

            {/* Row 1: FSRS Standup */}
            <button
              type="button"
              onClick={() => (onOpenStandup ? onOpenStandup() : onOpenApp('inbox'))}
              className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-surface-panel-hover/50 transition-colors group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-8 h-8 rounded-md bg-led-cyan/10 border border-led-cyan/30 flex items-center justify-center text-led-cyan shrink-0">
                  <Brain className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-text-primary group-hover:text-led-cyan transition-colors">
                    {t(ui.dashboard.morningRecall)}
                  </div>
                  <div className="text-[11px] text-text-muted truncate">
                    5-min FSRS memory check + cold-start micro-repair
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="px-2 py-0.5 rounded bg-surface-panel-alt border border-surface-border text-[11px] font-code text-led-cyan">
                  {dueStandupCount} due
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-text-muted group-hover:text-text-primary" />
              </div>
            </button>

            {/* Row 2: Active Ops Ticket / Crisis */}
            <button
              type="button"
              onClick={() => (onOpenCrisis ? onOpenCrisis('boss') : onOpenApp('inbox'))}
              className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-surface-panel-hover/50 transition-colors group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-8 h-8 rounded-md bg-led-violet/10 border border-led-violet/30 flex items-center justify-center text-led-violet shrink-0">
                  <ShieldAlert className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-text-primary group-hover:text-led-violet transition-colors truncate">
                    {activeTicket ? t(activeTicket.title) : 'Ops War Room & Crisis Bosses'}
                  </div>
                  <div className="text-[11px] text-text-muted truncate">
                    Boss battles, debugging dungeons, incident sirens &amp; PR reviews
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="px-2 py-0.5 rounded bg-led-violet/10 border border-led-violet/30 text-[10px] font-code text-led-violet uppercase">
                  Ops
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-text-muted group-hover:text-text-primary" />
              </div>
            </button>

            {/* Row 3: Quick Workbench Launch (Sim Lab & Dev IDE) */}
            <div className="px-4 py-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-text-secondary">
                <span className="font-code text-[11px] text-text-muted uppercase">Direct Bench:</span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => onOpenApp('simLab')}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface-panel-alt hover:bg-surface-panel-hover border border-surface-border text-xs font-code text-text-primary transition-colors"
                >
                  <PlaySquare className="w-3.5 h-3.5 text-led-cyan" />
                  <span>Python Sim Lab</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenApp('devIde')}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface-panel-alt hover:bg-surface-panel-hover border border-surface-border text-xs font-code text-text-primary transition-colors"
                >
                  <Terminal className="w-3.5 h-3.5 text-led-emerald" />
                  <span>Dev IDE &amp; ASGI</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenApp('telemetry')}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface-panel-alt hover:bg-surface-panel-hover border border-surface-border text-xs font-code text-text-primary transition-colors"
                >
                  <span>100x Telemetry</span>
                </button>
              </div>
            </div>
          </section>

          {/* 13-Phase Campaign Strip */}
          <section className="bg-surface-panel border border-surface-border rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-code uppercase tracking-wider text-text-muted">
                Campaign Trajectory (P0 → P12 SDE-2)
              </span>
              <button
                type="button"
                onClick={() => (onOpenCurriculum ? onOpenCurriculum() : onOpenApp('constellation'))}
                className="text-[11px] font-code text-brand-copper hover:underline"
              >
                Open Full Matrix →
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {curriculumMap.phases.map((phase) => {
                const masteredInPhase = phase.nodes.filter(
                  (n) => (profile.nodeProgress[n.id]?.masteryScore ?? 0) >= 0.85
                ).length;
                const isDone = masteredInPhase > 0 && masteredInPhase === phase.nodes.length;
                const isCurrent = phase.id === profile.currentPhase;
                const isDeep = ['P0', 'P1', 'P2', 'P3'].includes(phase.id);

                return (
                  <button
                    key={phase.id}
                    type="button"
                    onClick={() => (onOpenCurriculum ? onOpenCurriculum() : onOpenApp('constellation'))}
                    title={`${phase.id}: ${t(phase.title)} (${masteredInPhase}/${phase.nodes.length})`}
                    className={`shrink-0 px-2.5 py-1.5 rounded-md border text-[11px] font-code flex items-center gap-1.5 transition-colors ${
                      isCurrent
                        ? 'bg-brand-copper/15 border-brand-copper text-brand-copper font-bold'
                        : isDone
                          ? 'bg-led-emerald/10 border-led-emerald/40 text-led-emerald'
                          : isDeep
                            ? 'bg-surface-panel-alt border-surface-border text-text-secondary hover:text-text-primary'
                            : 'bg-surface-desktop border-surface-border/60 text-text-muted'
                    }`}
                  >
                    {isDone ? (
                      <CheckCircle2 className="w-3 h-3" />
                    ) : !isDeep ? (
                      <Lock className="w-2.5 h-2.5 opacity-60" />
                    ) : null}
                    <span>{phase.id}</span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        {/* RIGHT (~38% = 5 cols): Live Kadai Topology Schematic + Engineer Dossier */}
        <div data-tour-target="tour-kadai-status" className="lg:col-span-5 space-y-5">
          <KadaiStatusCard
            currentPhase={profile.currentPhase}
            onOpenTelemetry={() => onOpenApp('telemetry')}
          />
          <ProgressSummary
            profile={profile}
            onOpenCurriculum={onOpenCurriculum}
            onOpenEvidence={() => onOpenApp('evidence')}
          />
        </div>
      </div>
    </div>
  );
}
