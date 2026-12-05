import { X, Play, Clock, Link2, Sparkles } from 'lucide-react';
import { useLanguage } from '../../i18n';
import { Button, LEDIndicator } from '../ui';
import type { SkillNodeDef } from '../../content/types';

interface NodeInspectorProps {
  node: SkillNodeDef | null;
  isMastered: boolean;
  isInProgress: boolean;
  isFrontierUnlocked?: boolean;
  onLaunch: (nodeId: string) => void;
  onClose: () => void;
}

export function NodeInspector({
  node,
  isMastered,
  isInProgress,
  isFrontierUnlocked,
  onLaunch,
  onClose,
}: NodeInspectorProps) {
  const { t } = useLanguage();

  if (!node) return null;

  const isUnlocked = node.status === 'unlocked' || isMastered || isInProgress;
  const isFrontier = isFrontierUnlocked ?? isUnlocked;

  return (
    <div className="absolute bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 sm:w-96 bg-surface-panel/95 backdrop-blur-xl border border-surface-border rounded-2xl p-4 shadow-[0_16px_40px_rgba(0,0,0,0.8)] z-20 select-none animate-in fade-in slide-in-from-bottom-4 duration-fast">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-2">
        <div className="flex items-center gap-2">
          <span className="text-[10px] uppercase font-code px-2 py-0.5 rounded bg-surface-panel-alt border border-surface-border text-led-cyan font-bold">
            {node.phase}
          </span>
          <div className="flex items-center gap-1.5 text-xs text-text-muted">
            <Clock className="w-3.5 h-3.5" />
            <span>~{node.estimatedMinutes}m</span>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="text-text-muted hover:text-text-primary p-1 rounded hover:bg-surface-panel-hover"
          title="Close Inspector"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Title */}
      <h3 className="text-sm font-bold text-text-primary mb-1 font-ui">
        {t(node.title)}
      </h3>

      {/* Kadai Tie-in */}
      <div className="bg-surface-desktop/80 p-2.5 rounded-xl border border-surface-border/60 my-2.5">
        <div className="text-[10px] font-code uppercase text-text-muted tracking-wider mb-1 flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-led-cyan" />
          <span>Kadai Context</span>
        </div>
        <p className="text-xs text-text-secondary leading-relaxed font-ui">
          {node.kadaiTieIn}
        </p>
      </div>

      {/* Status & Prerequisites */}
      <div className="flex items-center justify-between text-xs my-3 pt-1 border-t border-surface-border/50">
        <div className="flex items-center gap-1.5">
          <LEDIndicator
            color={isMastered ? 'emerald' : isInProgress ? 'amber' : isFrontier ? 'cyan' : 'amber'}
            size="sm"
          />
          <span className="text-text-secondary font-code text-[11px]">
            {isMastered
              ? 'Mastered (≥85%)'
              : isInProgress
              ? 'In Progress'
              : isFrontier
              ? 'Frontier Ready'
              : isUnlocked
              ? 'Prereq Recommended'
              : 'Coming Soon'}
          </span>
        </div>

        {node.prerequisites.length > 0 && (
          <div className="flex items-center gap-1 text-[11px] text-text-muted font-code">
            <Link2 className="w-3 h-3" />
            <span>{node.prerequisites.length} prereq</span>
          </div>
        )}
      </div>

      {/* Launch Mission CTA */}
      <div className="pt-2">
        {isUnlocked ? (
          <Button
            variant="primary"
            size="md"
            className="w-full"
            icon={<Play className="w-4 h-4 fill-current" />}
            onClick={() => onLaunch(node.id)}
          >
            {isMastered ? 'Replay Mission' : 'Launch Mission'}
          </Button>
        ) : (
          <div className="text-center p-2 rounded-lg bg-surface-panel-alt border border-surface-border text-xs text-text-muted font-ui">
            Coming in your journey
          </div>
        )}
      </div>
    </div>
  );
}
