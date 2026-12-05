import { ArrowLeft, Compass, Layers, ShieldAlert, Sparkles, CheckCircle2, Play } from 'lucide-react';
import { useLanguage } from '../../i18n';
import type { ConceptNode, PhaseConfig, SkillNodeDef } from '../../content/types';
import { getExplainerById } from '../../content/explainers';
import { Explainer } from '../explainer/Explainer';
import { SqliteExplorer } from '../telemetry/SqliteExplorer';
import { ServerLoadSimulator } from '../telemetry/ServerLoadSimulator';

interface RoadmapPreviewViewProps {
  nodeDef: SkillNodeDef;
  phaseConfig: PhaseConfig;
  previewNode: ConceptNode;
  onClose: () => void;
  onJumpToActive?: () => void;
}

export function RoadmapPreviewView({
  nodeDef,
  phaseConfig,
  previewNode,
  onClose,
  onJumpToActive,
}: RoadmapPreviewViewProps) {
  const { t, language } = useLanguage();

  const subtopics = nodeDef.subtopics?.length ? nodeDef.subtopics : nodeDef.tags;

  const previewExplainer = (() => {
    if (phaseConfig.id === 'P4') return getExplainerById('sql-btree-joins');
    if (phaseConfig.id === 'P5' || phaseConfig.id === 'P6') return getExplainerById('middleware-onion');
    if (phaseConfig.id === 'P8') return getExplainerById('asyncio-event-loop');
    if (phaseConfig.id === 'P9') return getExplainerById('docker-cicd-pipeline');
    return getExplainerById('fastapi-di-graph');
  })();

  return (
    <div className="h-full flex flex-col bg-surface-desktop overflow-hidden">
      {/* Top Bar */}
      <div className="h-12 bg-surface-panel border-b border-surface-border px-3 sm:px-5 flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onClose}
            aria-label="Back to Cockpit"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface-panel-alt hover:bg-surface-panel-hover border border-surface-border text-xs font-code text-text-secondary hover:text-text-primary transition-colors shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Cockpit</span>
          </button>

          <div className="min-w-0 flex items-center gap-2">
            <span className="font-code text-[11px] px-1.5 py-0.5 rounded bg-led-amber/15 text-led-amber border border-led-amber/30 font-semibold shrink-0">
              {phaseConfig.id} • {phaseConfig.targetYoE} YoE
            </span>
            <h1 className="text-sm font-bold text-text-primary truncate">{t(nodeDef.title)}</h1>
          </div>
        </div>

        <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface-panel-alt border border-surface-border text-[11px] font-code text-led-cyan shrink-0">
          <Compass className="w-3.5 h-3.5" />
          <span>Coming in your journey</span>
        </span>
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 pb-20 lg:pb-6">
        <div className="max-w-5xl mx-auto space-y-5">
          {/* Honest Syllabus Preview Header */}
          <div className="p-5 rounded-xl bg-surface-panel border border-surface-border space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 text-xs font-code uppercase tracking-wider text-led-amber font-bold">
                <Sparkles className="w-4 h-4" />
                <span>
                  {phaseConfig.id} Syllabus Spec &amp; Live Architecture Preview ({phaseConfig.kadaiVersion})
                </span>
              </div>
              <span className="text-[11px] font-code text-text-muted">
                Est. {nodeDef.estimatedMinutes}m • Full 8-step mission unlocks after P0–P3
              </span>
            </div>

            <p className="text-sm font-semibold text-text-primary">{nodeDef.kadaiTieIn}</p>
            <p className="text-xs text-text-secondary leading-relaxed">{t(previewNode.concept.plain)}</p>

            {/* Subtopics Chips */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {subtopics.map((topic) => (
                <span
                  key={topic}
                  className="px-2 py-0.5 rounded bg-surface-panel-alt border border-surface-border text-[11px] font-code text-led-cyan"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>

          {/* Competency Outcomes + Phase Crisis Boss */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-surface-panel-alt border border-surface-border space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-code font-bold text-led-emerald uppercase">
                <Layers className="w-4 h-4" />
                <span>{phaseConfig.id} Competency Rubric</span>
              </div>
              <ul className="space-y-2">
                {(phaseConfig.outcomes ?? []).map((outcome, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-text-primary leading-relaxed">
                    <CheckCircle2 className="w-3.5 h-3.5 text-led-emerald shrink-0 mt-0.5" />
                    <span>{t(outcome)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-led-violet/10 border border-led-violet/30 space-y-2.5 flex flex-col justify-between">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-code font-bold text-led-violet uppercase">
                  <ShieldAlert className="w-4 h-4" />
                  <span>Phase Boss Encounter</span>
                </div>
                <h3 className="text-sm font-bold text-text-primary">{phaseConfig.bossName}</h3>
                <p className="text-xs text-text-secondary leading-relaxed">
                  {t(phaseConfig.bossDescription)}
                </p>
              </div>

              {onJumpToActive && (
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={onJumpToActive}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-brand-copper text-white text-xs font-code font-semibold hover:brightness-110 transition-all"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>
                      {language === 'ta'
                        ? 'Active P0–P3 Mission Start Pannu'
                        : 'Train Active P0–P3 Mission'}
                    </span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Real Interactive Preview Lab for this Phase */}
          <div className="space-y-2">
            <div className="text-xs font-code uppercase tracking-wider text-led-cyan font-bold">
              Interactive Preview Lab ({phaseConfig.id})
            </div>
            {phaseConfig.id === 'P4' ? (
              <SqliteExplorer />
            ) : ['P10', 'P11', 'P12'].includes(phaseConfig.id) ? (
              <ServerLoadSimulator />
            ) : previewExplainer ? (
              <Explainer explainer={previewExplainer} />
            ) : (
              <ServerLoadSimulator />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
