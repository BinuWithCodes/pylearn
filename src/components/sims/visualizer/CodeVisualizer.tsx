import { useState, useEffect, useRef, useCallback } from 'react';
import type { ReactNode } from 'react';
import {
  AlertTriangle,
  Terminal,
  Activity,
  ArrowRight,
  Loader2,
} from 'lucide-react';
import { TimelineControls } from './TimelineControls';
import { CallStackPanel } from './CallStackPanel';
import { HeapMemoryPanel } from './HeapMemoryPanel';
import type { TraceResult } from '../../../runtime/sim-types';

interface CodeVisualizerProps {
  code: string;
  traceResult: TraceResult | null;
  isLoading?: boolean;
  onStepChange?: (step: number) => void;
  headerSlot?: ReactNode;
}

export function CodeVisualizer({
  code,
  traceResult,
  isLoading = false,
  onStepChange,
  headerSlot,
}: CodeVisualizerProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [trackedTrace, setTrackedTrace] = useState<TraceResult | null>(traceResult);
  const playTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  if (traceResult !== trackedTrace) {
    setTrackedTrace(traceResult);
    setCurrentStep(0);
    setIsPlaying(false);
  }

  const frames = traceResult?.frames || [];
  const totalSteps = frames.length;
  const currentFrame = frames[currentStep] || null;
  const activeLine = currentFrame ? currentFrame.line : -1;

  // Split code into lines for highlighting
  const codeLines = code.split('\n');

  // Step change notifier
  const setStep = useCallback(
    (step: number) => {
      const clamped = Math.max(0, Math.min(step, totalSteps - 1));
      setCurrentStep(clamped);
      if (onStepChange) {
        onStepChange(clamped);
      }
    },
    [totalSteps, onStepChange]
  );

  // Autoplay step timer
  useEffect(() => {
    if (!isPlaying || totalSteps === 0) {
      if (playTimerRef.current) clearTimeout(playTimerRef.current);
      return;
    }

    const interval = 1000 / speed;
    playTimerRef.current = setTimeout(() => {
      if (currentStep >= totalSteps - 1) {
        setIsPlaying(false);
      } else {
        setStep(currentStep + 1);
      }
    }, interval);

    return () => {
      if (playTimerRef.current) clearTimeout(playTimerRef.current);
    };
  }, [isPlaying, currentStep, totalSteps, speed, setStep]);

  return (
    <div className="flex flex-col gap-4 w-full">
      {headerSlot}

      {/* Infinite loop / truncation warm amber guard */}
      {traceResult?.infiniteLoopDetected && (
        <div className="p-3.5 rounded-xl bg-led-amber/10 border border-led-amber/40 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-led-amber shrink-0 mt-0.5" />
          <div className="space-y-1">
            <div className="text-xs font-semibold text-led-amber uppercase tracking-wider font-code">
              Not yet: Your loop never ends
            </div>
            <p className="text-xs text-text-primary leading-relaxed">
              Execution reached the 1,000-step safety limit or hit the 3-second timeout.
              Check your loop condition to ensure it terminates!
            </p>
          </div>
        </div>
      )}

      {/* Main visualizer grid: Left Code + Delta, Right Stack & Heap */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Column (6 cols): Code & Execution Pointer */}
        <div className="lg:col-span-6 flex flex-col gap-3">
          <div className="bg-surface-desktop border border-surface-border rounded-xl overflow-hidden shadow-inner">
            <div className="flex items-center justify-between px-3 py-2 bg-surface-panel border-b border-surface-border">
              <span className="text-[11px] font-code text-text-muted uppercase tracking-wider">
                Source Code • Step-Through
              </span>
              {isLoading && (
                <div className="flex items-center gap-1 text-[11px] font-code text-led-amber animate-pulse">
                  <Loader2 className="w-3 h-3 animate-spin" />
                  <span>Tracing runtime...</span>
                </div>
              )}
              {!isLoading && currentFrame && (
                <div className="flex items-center gap-1.5 text-[11px] font-code text-led-cyan">
                  <Activity className="w-3.5 h-3.5" />
                  <span>Line {currentFrame.line}</span>
                </div>
              )}
            </div>

            <div className="p-2 font-code text-xs overflow-x-auto select-none">
              {codeLines.map((line, idx) => {
                const lineNum = idx + 1;
                const isCurrent = lineNum === activeLine;

                return (
                  <div
                    key={idx}
                    className={`flex items-center gap-3 px-2 py-0.5 rounded transition-colors ${
                      isCurrent
                        ? 'bg-led-cyan/15 border-l-2 border-led-cyan text-text-primary font-semibold'
                        : 'text-text-secondary hover:bg-surface-panel-alt/40'
                    }`}
                  >
                    <span className="text-[10px] text-text-muted w-5 text-right select-none">
                      {lineNum}
                    </span>
                    <span className="w-3 text-led-cyan">
                      {isCurrent && <ArrowRight className="w-3 h-3" />}
                    </span>
                    <pre className="font-code text-xs leading-relaxed">{line || ' '}</pre>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Delta callout banner */}
          {currentFrame?.deltaDescription && (
            <div className="p-2.5 rounded-xl bg-surface-panel-alt border border-led-cyan/30 flex items-center gap-2">
              <span className="text-[10px] uppercase font-code px-1.5 py-0.5 rounded bg-led-cyan/20 text-led-cyan font-bold">
                Delta
              </span>
              <span className="text-xs font-code text-text-primary">
                {currentFrame.deltaDescription}
              </span>
            </div>
          )}

          {/* Stdout Console */}
          <div className="bg-surface-desktop border border-surface-border rounded-xl p-3 space-y-1.5">
            <div className="flex items-center gap-2 text-[11px] font-code text-text-muted uppercase">
              <Terminal className="w-3.5 h-3.5" />
              <span>Standard Output</span>
            </div>
            <pre className="text-xs font-code text-led-emerald min-h-[40px] max-h-[100px] overflow-y-auto whitespace-pre-wrap">
              {currentFrame?.stdout || '(No output yet)'}
            </pre>
          </div>
        </div>

        {/* Right Column (6 cols): Stack Frames & Heap Object Pool */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <CallStackPanel callStack={currentFrame?.callStack || []} />
          <HeapMemoryPanel
            heap={currentFrame?.heap || {}}
            callStack={currentFrame?.callStack || []}
          />
        </div>
      </div>

      {/* Bottom Timeline Controls */}
      <TimelineControls
        currentStep={currentStep}
        totalSteps={totalSteps}
        isPlaying={isPlaying}
        speed={speed}
        onPlayPause={() => setIsPlaying(!isPlaying)}
        onStepForward={() => setStep(currentStep + 1)}
        onStepBack={() => setStep(currentStep - 1)}
        onFirstStep={() => setStep(0)}
        onLastStep={() => setStep(totalSteps - 1)}
        onReset={() => {
          setIsPlaying(false);
          setStep(0);
        }}
        onSpeedChange={(s) => setSpeed(s)}
        onScrub={(s) => setStep(s)}
      />
    </div>
  );
}
