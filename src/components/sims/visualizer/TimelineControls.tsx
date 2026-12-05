import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
} from 'lucide-react';
import { Button } from '../../ui';

interface TimelineControlsProps {
  currentStep: number;
  totalSteps: number;
  isPlaying: boolean;
  speed: number;
  onPlayPause: () => void;
  onStepForward: () => void;
  onStepBack: () => void;
  onFirstStep: () => void;
  onLastStep: () => void;
  onReset: () => void;
  onSpeedChange: (speed: number) => void;
  onScrub: (step: number) => void;
}

export function TimelineControls({
  currentStep,
  totalSteps,
  isPlaying,
  speed,
  onPlayPause,
  onStepForward,
  onStepBack,
  onFirstStep,
  onLastStep,
  onReset,
  onSpeedChange,
  onScrub,
}: TimelineControlsProps) {
  const maxStep = Math.max(0, totalSteps - 1);
  const speeds = [0.5, 1, 1.5, 2];

  return (
    <div className="sticky bottom-0 z-10 flex flex-col gap-2 p-3 bg-surface-panel-alt/95 backdrop-blur-md border border-surface-border rounded-xl shadow-lg">
      {/* Top row: scrub bar and frame counter */}
      <div className="flex items-center gap-3">
        <span className="text-[11px] font-code text-text-muted whitespace-nowrap min-w-[70px]">
          Step {totalSteps > 0 ? currentStep + 1 : 0} / {totalSteps}
        </span>

        <input
          type="range"
          min={0}
          max={maxStep}
          value={currentStep}
          disabled={totalSteps === 0}
          onChange={(e) => onScrub(Number(e.target.value))}
          className="w-full h-1.5 bg-surface-desktop rounded-lg appearance-none cursor-pointer accent-led-cyan"
          aria-label="Simulation step timeline"
        />

        <Button
          variant="ghost"
          size="sm"
          onClick={onReset}
          className="text-xs p-1 h-7 text-text-muted hover:text-text-primary"
          title="Reset to beginning"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </Button>
      </div>

      {/* Bottom row: navigation buttons and playback speed */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1 sm:gap-1.5">
          <Button
            variant="ghost"
            size="sm"
            onClick={onFirstStep}
            disabled={currentStep === 0 || totalSteps === 0}
            className="p-1 h-7 text-text-secondary"
            title="First step"
          >
            <SkipBack className="w-3.5 h-3.5" />
          </Button>

          <Button
            variant="secondary"
            size="sm"
            onClick={onStepBack}
            disabled={currentStep === 0 || totalSteps === 0}
            className="px-2 h-7 gap-1 text-xs font-code"
            title="Step back (Previous line)"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Back</span>
          </Button>

          <Button
            variant={isPlaying ? 'secondary' : 'primary'}
            size="sm"
            onClick={onPlayPause}
            disabled={totalSteps === 0}
            className="px-3 h-7 gap-1.5 text-xs font-code"
            title={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" />
                <span>Play</span>
              </>
            )}
          </Button>

          <Button
            variant="secondary"
            size="sm"
            onClick={onStepForward}
            disabled={currentStep >= maxStep || totalSteps === 0}
            className="px-2 h-7 gap-1 text-xs font-code"
            title="Step forward (Next line)"
          >
            <span className="hidden sm:inline">Step</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={onLastStep}
            disabled={currentStep >= maxStep || totalSteps === 0}
            className="p-1 h-7 text-text-secondary"
            title="Last step"
          >
            <SkipForward className="w-3.5 h-3.5" />
          </Button>
        </div>

        {/* Speed toggle pills */}
        <div className="flex items-center gap-1 bg-surface-desktop p-0.5 rounded-lg border border-surface-border">
          {speeds.map((s) => (
            <button
              key={s}
              onClick={() => onSpeedChange(s)}
              className={`px-2 py-0.5 text-[10px] font-code rounded transition-colors ${
                speed === s
                  ? 'bg-led-cyan text-text-inverse font-bold'
                  : 'text-text-muted hover:text-text-primary'
              }`}
            >
              {s}x
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
