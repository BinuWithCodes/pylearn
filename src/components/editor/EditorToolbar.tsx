import { Play, Send, RotateCcw, Loader2, Lightbulb } from 'lucide-react';
import { Button } from '../ui';
import { LEDIndicator } from '../ui/LEDIndicator';

export interface EditorToolbarProps {
  onRun: () => void;
  onSubmit?: () => void;
  onReset?: () => void;
  isRunning?: boolean;
  status?: 'idle' | 'loading' | 'ready' | 'running' | 'error' | 'restarting';
  statusLabel?: string;
  hintsCount?: number;
  maxHints?: number;
  onUseHint?: () => void;
  canSubmit?: boolean;
}

export function EditorToolbar({
  onRun,
  onSubmit,
  onReset,
  isRunning = false,
  status = 'ready',
  statusLabel,
  hintsCount,
  maxHints,
  onUseHint,
  canSubmit = true,
}: EditorToolbarProps) {
  const getLedColor = () => {
    switch (status) {
      case 'ready':
      case 'idle':
        return 'emerald';
      case 'running':
      case 'loading':
      case 'restarting':
        return 'amber';
      case 'error':
        return 'violet';
      default:
        return 'cyan';
    }
  };

  return (
    <div className="min-h-11 py-1.5 bg-surface-panel-alt/90 border-b border-surface-border px-2.5 sm:px-3 flex flex-wrap items-center justify-between gap-1.5 sm:gap-2 select-none">
      {/* Left controls: Run & Submit */}
      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
        <Button
          variant="primary"
          size="sm"
          onClick={onRun}
          disabled={isRunning || status === 'loading' || status === 'restarting'}
          icon={isRunning ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5 fill-current" />}
          className="font-code text-xs"
        >
          <span>Run</span>
          <span className="hidden sm:inline-block ml-1 text-[10px] opacity-75 font-normal">
            (Ctrl+↵)
          </span>
        </Button>

        {onSubmit && (
          <Button
            variant="secondary"
            size="sm"
            onClick={onSubmit}
            disabled={!canSubmit || isRunning || status === 'loading' || status === 'restarting'}
            icon={<Send className="w-3.5 h-3.5" />}
            className="font-code text-xs text-led-emerald border-led-emerald/30 hover:bg-led-emerald/10"
          >
            <span>Submit CI</span>
          </Button>
        )}

        {onReset && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onReset}
            disabled={isRunning}
            icon={<RotateCcw className="w-3 h-3 text-text-muted" />}
            title="Reset to starter code"
          >
            <span className="sr-only">Reset</span>
          </Button>
        )}
      </div>

      {/* Right controls: Runtime LED Status & Hints */}
      <div className="flex items-center gap-3">
        {onUseHint && maxHints !== undefined && maxHints > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onUseHint}
            icon={<Lightbulb className="w-3.5 h-3.5 text-led-amber" />}
            className="text-xs font-code text-led-amber hover:bg-led-amber/10"
          >
            <span>Hint ({hintsCount ?? 0}/{maxHints})</span>
          </Button>
        )}

        <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-surface-desktop/60 border border-surface-border text-[11px] font-code text-text-secondary">
          <LEDIndicator color={getLedColor()} pulse={isRunning || status === 'loading' || status === 'restarting'} />
          <span className="hidden md:inline">
            {statusLabel ?? (status === 'loading' ? 'Warming up...' : status === 'running' ? 'Running...' : 'Python 3.12')}
          </span>
        </div>
      </div>
    </div>
  );
}
