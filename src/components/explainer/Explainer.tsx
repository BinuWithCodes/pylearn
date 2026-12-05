import { useState, useEffect } from 'react';
import {
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Sparkles,
  Sliders,
  Code2,
} from 'lucide-react';
import { ExplainerSvgCanvas } from './ExplainerSvgCanvas';
import type { ExplainerDef, ExplainerFrame } from '../../content/explainer-types';
import { useLanguage } from '../../i18n';
import { Button } from '../ui';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface ExplainerProps {
  explainer: ExplainerDef;
  onTinkerLaunch?: (code: string) => void;
}

function applyTryItParam(frame: ExplainerFrame, paramName: string | undefined, val: string | number): ExplainerFrame {
  if (!paramName || val === '' || val === undefined) return frame;
  const valStr = String(val);
  // Replace default parameter values (e.g. 42) in captions/sublabels/labels dynamically
  const replaceVal = (txt: string) =>
    paramName === 'order_id' ? txt.replace(/\b42\b/g, valStr) : txt;

  return {
    ...frame,
    caption: {
      en: replaceVal(frame.caption.en),
      ta: replaceVal(frame.caption.ta),
    },
    elements: frame.elements.map((el) => ({
      ...el,
      sublabel: el.sublabel ? replaceVal(el.sublabel) : undefined,
      badge: el.badge ? replaceVal(el.badge) : undefined,
    })),
    connections: frame.connections.map((c) => ({
      ...c,
      label: c.label ? replaceVal(c.label) : undefined,
    })),
  };
}

export function Explainer({ explainer, onTinkerLaunch }: ExplainerProps) {
  const { t } = useLanguage();
  const reducedMotion = useReducedMotion();
  const [currentFrameIdx, setCurrentFrameIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  const frames = explainer.frames;
  const totalFrames = frames.length;
  const safeFrameIdx = Math.min(currentFrameIdx, Math.max(0, totalFrames - 1));
  const rawFrame = frames[safeFrameIdx] || frames[0];

  // "Try it yourself" parameter state
  const [tryItValue, setTryItValue] = useState<string | number>(
    explainer.tryIt?.defaultValue ?? ''
  );

  const currentFrame = applyTryItParam(rawFrame, explainer.tryIt?.paramName, tryItValue);

  useEffect(() => {
    if (!isPlaying || totalFrames === 0) return;
    const interval = 2200 / speed;
    const timer = setTimeout(() => {
      setCurrentFrameIdx((idx) => {
        if (idx + 1 >= totalFrames - 1) {
          setIsPlaying(false);
        }
        return Math.min(idx + 1, totalFrames - 1);
      });
    }, interval);
    return () => clearTimeout(timer);
  }, [isPlaying, safeFrameIdx, totalFrames, speed]);

  const tinkerPayload = explainer.theaterTinkerCode
    ? explainer.tryIt?.paramName === 'order_id'
      ? explainer.theaterTinkerCode.replace(/\b42\b/g, String(tryItValue))
      : explainer.theaterTinkerCode
    : undefined;

  return (
    <div className="p-4 bg-surface-panel-alt rounded-xl border border-surface-border space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-surface-border">
        <div>
          <h3 className="text-sm font-semibold text-text-primary">
            {t(explainer.title)}
          </h3>
          <p className="text-xs text-text-secondary">
            {t(explainer.subtitle)}
          </p>
        </div>

        {tinkerPayload && onTinkerLaunch && (
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onTinkerLaunch(tinkerPayload)}
            className="text-xs font-code gap-1.5 self-start sm:self-auto text-led-cyan"
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>{'Hijack & Tinker'}</span>
          </Button>
        )}
      </div>

      {/* Kadai Real-World Analogy */}
      <div className="p-2.5 rounded-lg bg-surface-desktop border border-surface-border flex items-start gap-2">
        <Sparkles className="w-3.5 h-3.5 text-led-cyan shrink-0 mt-0.5" />
        <p className="text-xs text-text-secondary leading-relaxed">
          <strong className="text-text-primary">Kadai Context: </strong>
          {t(explainer.kadaiContext)}
        </p>
      </div>

      {/* "Try it yourself" parameter bar */}
      {explainer.tryIt && (
        <div className="p-2.5 bg-surface-desktop rounded-lg border border-surface-border flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-code">
            <Sliders className="w-3.5 h-3.5 text-led-emerald" />
            <span className="text-text-primary">{t(explainer.tryIt.label)}:</span>
          </div>

          <div className="flex items-center gap-1.5">
            {explainer.tryIt.options?.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  setTryItValue(opt);
                  setCurrentFrameIdx(0);
                }}
                className={`px-2.5 py-1 rounded text-xs font-code transition-colors ${
                  tryItValue === opt
                    ? 'bg-led-emerald text-text-inverse font-bold'
                    : 'bg-surface-panel text-text-secondary hover:text-text-primary'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Reduced Motion Static Step-by-Step Cards OR Animated SVG Canvas */}
      {reducedMotion ? (
        <div className="space-y-2.5" data-testid="explainer-reduced-motion-cards">
          {frames.map((raw, idx) => {
            const f = applyTryItParam(raw, explainer.tryIt?.paramName, tryItValue);
            return (
              <div
                key={f.id}
                className={`p-3 rounded-xl border ${
                  idx === safeFrameIdx
                    ? 'bg-surface-desktop border-led-cyan/60'
                    : 'bg-surface-desktop/70 border-surface-border'
                } space-y-1.5`}
              >
                <div className="flex items-center justify-between text-xs font-code">
                  <span className="font-bold text-led-cyan">{t(f.title)}</span>
                  <span className="text-[10px] text-text-muted">Step {idx + 1}/{totalFrames}</span>
                </div>
                <p className="text-xs text-text-primary leading-relaxed">{t(f.caption)}</p>
                {f.whatChanged && (
                  <p className="text-[11px] font-code text-led-emerald">✦ {t(f.whatChanged)}</p>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <>
          {/* Animated SVG Canvas */}
          <ExplainerSvgCanvas frame={currentFrame} />

          {/* Frame Caption Card */}
          <div className="p-3 rounded-lg bg-surface-desktop border border-surface-border space-y-1">
            <div className="flex items-center justify-between text-xs font-code font-bold text-led-cyan">
              <span>{t(currentFrame.title)}</span>
              {currentFrame.whatChanged && (
                <span className="text-[10px] text-led-emerald font-normal">
                  ✦ {t(currentFrame.whatChanged)}
                </span>
              )}
            </div>
            <p className="text-xs text-text-primary leading-relaxed">
              {t(currentFrame.caption)}
            </p>
          </div>

          {/* Interactive Timeline Scrub Bar */}
          {totalFrames > 1 && (
            <div className="space-y-1">
              <input
                type="range"
                aria-label="Scrub explainer frames"
                min={0}
                max={totalFrames - 1}
                value={safeFrameIdx}
                onChange={(e) => {
                  setIsPlaying(false);
                  setCurrentFrameIdx(Number(e.target.value));
                }}
                className="w-full h-1.5 bg-surface-desktop rounded appearance-none cursor-pointer accent-led-cyan"
              />
            </div>
          )}

          {/* Timeline Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex items-center gap-1.5">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setIsPlaying(false);
                  setCurrentFrameIdx((idx) => Math.max(0, idx - 1));
                }}
                disabled={safeFrameIdx === 0}
                className="px-2 h-7 gap-1 text-xs font-code"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Prev</span>
              </Button>

              <Button
                variant={isPlaying ? 'secondary' : 'primary'}
                size="sm"
                onClick={() => {
                  if (!isPlaying && safeFrameIdx >= totalFrames - 1) {
                    setCurrentFrameIdx(0);
                  }
                  setIsPlaying(!isPlaying);
                }}
                className="px-3 h-7 gap-1 text-xs font-code"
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
                onClick={() => {
                  setIsPlaying(false);
                  setCurrentFrameIdx((idx) => Math.min(totalFrames - 1, idx + 1));
                }}
                disabled={safeFrameIdx >= totalFrames - 1}
                className="px-2 h-7 gap-1 text-xs font-code"
              >
                <span>Next</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Button>

              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setIsPlaying(false);
                  setCurrentFrameIdx(0);
                }}
                className="p-1 h-7 text-text-muted hover:text-text-primary"
                title="Replay from start"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </Button>
            </div>

            {/* Step indicator and speed toggle */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-code text-text-muted">
                Frame {safeFrameIdx + 1} / {totalFrames}
              </span>

              <div className="flex items-center gap-1 bg-surface-desktop p-0.5 rounded-lg border border-surface-border">
                {[0.5, 1, 2].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSpeed(s)}
                    className={`px-1.5 py-0.5 text-[10px] font-code rounded ${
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
        </>
      )}
    </div>
  );
}
