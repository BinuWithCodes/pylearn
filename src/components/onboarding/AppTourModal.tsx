import { useState, useEffect, useCallback } from 'react';
import {
  X,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Compass,
  Terminal,
  Lightbulb,
  Languages,
  Map,
  Layers,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
} from 'lucide-react';
import { useLanguage } from '../../i18n';
import { Button } from '../ui';
import type { WorkspaceView } from '../hearthOS/types';
import { TOUR_STOPS, type TourStop } from './tour-stops';

interface AppTourModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStartLesson1: () => void;
  onOpenApp: (appId: WorkspaceView) => void;
  onNavigateStop?: (stop: TourStop) => void;
  onOpenIdhuEnna: () => void;
  onOpenPlacement: () => void;
}

interface RectBox {
  top: number;
  left: number;
  width: number;
  height: number;
}

function findVisibleTargetElement(targetId: string): HTMLElement | null {
  if (typeof document === 'undefined') return null;
  const candidates = document.querySelectorAll(`[data-tour-target="${targetId}"]`);
  for (const node of Array.from(candidates)) {
    const el = node as HTMLElement;
    const rect = el.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      return el;
    }
  }
  return (candidates[0] as HTMLElement | undefined) ?? null;
}

export function AppTourModal({
  isOpen,
  onClose,
  onStartLesson1,
  onOpenApp,
  onNavigateStop,
  onOpenIdhuEnna,
  onOpenPlacement,
}: AppTourModalProps) {
  const { t, language, setLanguage } = useLanguage();
  const [stepIdx, setStepIdx] = useState(0);
  const [showChapterMenu, setShowChapterMenu] = useState(false);
  const [targetRect, setTargetRect] = useState<RectBox | null>(null);
  const [viewport, setViewport] = useState(() => ({
    width: typeof window !== 'undefined' ? window.innerWidth : 1280,
    height: typeof window !== 'undefined' ? window.innerHeight : 800,
  }));

  const currentStop = TOUR_STOPS[stepIdx] ?? TOUR_STOPS[0];

  // Sync HearthOS Shell view & sub-tab whenever active stop changes
  useEffect(() => {
    if (!isOpen) return;
    if (onNavigateStop) {
      onNavigateStop(currentStop);
    }
  }, [isOpen, currentStop, onNavigateStop]);

  const measureTarget = useCallback(() => {
    if (!isOpen || typeof document === 'undefined') return;
    setViewport({ width: window.innerWidth, height: window.innerHeight });

    const el = findVisibleTargetElement(currentStop.target);
    if (!el) {
      setTargetRect(null);
      return;
    }

    const r = el.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) {
      setTargetRect(null);
      return;
    }

    const pad = 6;
    setTargetRect({
      top: Math.max(4, r.top - pad),
      left: Math.max(4, r.left - pad),
      width: Math.min(window.innerWidth - 8, r.width + pad * 2),
      height: Math.min(window.innerHeight - 8, r.height + pad * 2),
    });
  }, [isOpen, currentStop.target]);

  // Scroll spotlight target smoothly into view & observe lazy-loaded module mounts
  useEffect(() => {
    if (!isOpen || typeof document === 'undefined') return;

    const scrollAndMeasure = () => {
      const el = findVisibleTargetElement(currentStop.target);
      if (el && typeof el.scrollIntoView === 'function') {
        try {
          el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } catch {
          // Ignore in jsdom
        }
      }
      measureTarget();
    };

    const raf = window.requestAnimationFrame(scrollAndMeasure);
    const t1 = window.setTimeout(scrollAndMeasure, 120);
    const t2 = window.setTimeout(measureTarget, 350);
    const t3 = window.setTimeout(measureTarget, 700);

    let observer: MutationObserver | null = null;
    if (typeof MutationObserver !== 'undefined') {
      observer = new MutationObserver(() => {
        measureTarget();
      });
      observer.observe(document.body, { childList: true, subtree: true });
    }

    window.addEventListener('resize', measureTarget);
    window.addEventListener('scroll', measureTarget, true);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      observer?.disconnect();
      window.removeEventListener('resize', measureTarget);
      window.removeEventListener('scroll', measureTarget, true);
    };
  }, [isOpen, currentStop.target, currentStop.view, currentStop.subTab, measureTarget]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        setStepIdx((i) => Math.min(TOUR_STOPS.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        setStepIdx((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isFirst = stepIdx === 0;
  const isLast = stepIdx === TOUR_STOPS.length - 1;
  const isMobile = viewport.width < 640;

  // Smart coachmark placement: keep card + footer strictly inside viewport on every screen size
  const cardStyle: React.CSSProperties = (() => {
    if (isMobile) {
      return {
        position: 'fixed',
        left: '10px',
        right: '10px',
        bottom: '64px',
        maxHeight: `${Math.max(220, viewport.height - 120)}px`,
      };
    }

    const cardWidth = 400;
    const defaultMaxHeight = `${Math.max(260, viewport.height - 76)}px`;

    if (!targetRect) {
      return {
        position: 'fixed',
        right: '24px',
        bottom: '24px',
        width: `${cardWidth}px`,
        maxHeight: defaultMaxHeight,
      };
    }

    const isLargeWorkspaceTarget =
      targetRect.width > viewport.width * 0.48 && targetRect.height > viewport.height * 0.48;

    // Large full-page workspace modules: dock neatly bottom-right so the module stays inspectable
    if (isLargeWorkspaceTarget) {
      return {
        position: 'fixed',
        right: '20px',
        bottom: '20px',
        width: `${cardWidth}px`,
        maxHeight: defaultMaxHeight,
      };
    }

    const spaceBelow = viewport.height - (targetRect.top + targetRect.height);
    const spaceAbove = targetRect.top;
    const leftClamped = Math.min(
      Math.max(16, targetRect.left + targetRect.width - cardWidth),
      viewport.width - cardWidth - 20
    );

    // Tall vertical left rail or catalog sidebar: place card neatly to its right
    if (targetRect.height > viewport.height * 0.5 && targetRect.left < viewport.width * 0.4) {
      return {
        position: 'fixed',
        left: `${Math.min(targetRect.left + targetRect.width + 16, viewport.width - cardWidth - 20)}px`,
        bottom: '24px',
        width: `${cardWidth}px`,
        maxHeight: defaultMaxHeight,
      };
    }

    // Right-hand pane (like Mission Workbench or Kadai Status): place card to its left
    if (targetRect.left > viewport.width * 0.48 && targetRect.left >= cardWidth + 24) {
      return {
        position: 'fixed',
        left: `${Math.max(20, targetRect.left - cardWidth - 16)}px`,
        bottom: '24px',
        width: `${cardWidth}px`,
        maxHeight: defaultMaxHeight,
      };
    }

    // Hero card (left column): anchor to bottom-right so footer & Next button are always visible even on 720p/768p laptops
    if (currentStop.target === 'tour-hero') {
      return {
        position: 'fixed',
        right: '24px',
        bottom: '20px',
        width: `${cardWidth}px`,
        maxHeight: defaultMaxHeight,
      };
    }

    if (spaceBelow >= 420) {
      const topPx = Math.max(56, targetRect.top + targetRect.height + 12);
      return {
        position: 'fixed',
        left: `${leftClamped}px`,
        top: `${topPx}px`,
        width: `${cardWidth}px`,
        maxHeight: `${Math.max(240, viewport.height - topPx - 20)}px`,
      };
    }

    if (spaceAbove >= 420) {
      const bottomPx = Math.max(24, viewport.height - targetRect.top + 12);
      return {
        position: 'fixed',
        left: `${leftClamped}px`,
        bottom: `${bottomPx}px`,
        width: `${cardWidth}px`,
        maxHeight: `${Math.max(240, viewport.height - bottomPx - 16)}px`,
      };
    }

    return {
      position: 'fixed',
      right: '24px',
      bottom: '20px',
      width: `${cardWidth}px`,
      maxHeight: defaultMaxHeight,
    };
  })();

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="HearthOS App Guided Tour"
      className="fixed inset-0 z-[95] pointer-events-none overflow-hidden"
    >
      {/* Animated Spotlight Cutout Ring around the live UI target */}
      {targetRect && (
        <div
          aria-hidden="true"
          style={{
            position: 'fixed',
            top: `${targetRect.top}px`,
            left: `${targetRect.left}px`,
            width: `${targetRect.width}px`,
            height: `${targetRect.height}px`,
            boxShadow: '0 0 0 9999px rgba(9, 13, 22, 0.56), 0 0 24px rgba(56, 189, 248, 0.45)',
          }}
          className="rounded-2xl border-2 border-led-cyan transition-all duration-300 pointer-events-none"
        />
      )}

      {/* Floating Coachmark Card (interactive) */}
      <div
        style={cardStyle}
        className="pointer-events-auto bg-surface-panel border-2 border-led-cyan/60 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.85)] overflow-hidden flex flex-col"
      >
        {/* Header */}
        <div className="px-3.5 py-2.5 bg-surface-panel-alt border-b border-surface-border flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <Map className="w-4 h-4 text-led-cyan shrink-0" />
            <span className="text-[11px] font-code font-bold text-led-cyan truncate">
              {t(currentStop.badge)}
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setShowChapterMenu((v) => !v)}
              aria-expanded={showChapterMenu}
              aria-label="Toggle module index"
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-led-cyan/40 bg-led-cyan/10 text-led-cyan text-[10px] font-code hover:bg-led-cyan/20 transition-colors"
            >
              <Layers className="w-3 h-3" />
              <span>{language === 'ta' ? 'Modules' : 'Modules'}</span>
              {showChapterMenu ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            </button>

            <button
              type="button"
              onClick={() => setLanguage(language === 'en' ? 'ta' : 'en')}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-led-amber/40 bg-led-amber/10 text-led-amber text-[10px] font-code hover:bg-led-amber/20 transition-colors"
            >
              <Languages className="w-3 h-3" />
              <span>{language === 'en' ? 'Tanglish' : 'English'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close Tour"
              className="p-1 rounded-md text-text-muted hover:text-text-primary hover:bg-surface-panel-hover transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Collapsible All-Modules Jump Index */}
        {showChapterMenu && (
          <div className="p-2.5 bg-surface-desktop border-b border-surface-border max-h-44 overflow-y-auto shrink-0">
            <div className="text-[10px] font-code uppercase tracking-wider text-text-muted px-1 pb-1.5">
              {language === 'ta'
                ? 'Entha Page / Module venumnaalum jump pannunga (19 Stops):'
                : 'Jump to any HearthOS Page, Feature, or Module (19 Stops):'}
            </div>
            <div className="grid grid-cols-2 gap-1">
              {TOUR_STOPS.map((stop, idx) => {
                const isActive = idx === stepIdx;
                const isVisited = idx < stepIdx;
                return (
                  <button
                    key={stop.id}
                    type="button"
                    onClick={() => {
                      setStepIdx(idx);
                      setShowChapterMenu(false);
                    }}
                    className={`px-2 py-1.5 rounded-lg border text-left text-[10px] font-code flex items-center gap-1.5 transition-colors ${
                      isActive
                        ? 'bg-led-cyan/15 border-led-cyan text-led-cyan font-bold'
                        : isVisited
                          ? 'bg-surface-panel border-led-emerald/30 text-text-primary hover:border-led-cyan/50'
                          : 'bg-surface-panel border-surface-border text-text-secondary hover:text-text-primary hover:border-surface-border-hover'
                    }`}
                  >
                    <span className="truncate flex-1">{`${idx + 1}. ${t(stop.chapter)}`}</span>
                    {isVisited && <CheckCircle2 className="w-2.5 h-2.5 text-led-emerald shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Body */}
        <div className="p-3.5 sm:p-4 space-y-2.5 overflow-y-auto">
          <h2 className="text-sm sm:text-base font-bold text-text-primary font-ui leading-snug">
            {t(currentStop.title)}
          </h2>

          <p className="text-xs text-text-secondary leading-relaxed font-ui">
            {t(currentStop.whatAndWhy)}
          </p>

          {/* Module Key Features / Sub-modules Chips */}
          {currentStop.highlights.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {currentStop.highlights.map((item, i) => (
                <span
                  key={i}
                  className="px-2 py-0.5 rounded-md bg-surface-desktop border border-surface-border text-[10px] font-code text-led-cyan"
                >
                  • {t(item)}
                </span>
              ))}
            </div>
          )}

          <div className="p-2.5 rounded-xl bg-led-amber/10 border border-led-amber/30 flex items-start gap-2 text-[11px] leading-relaxed font-ui">
            <Sparkles className="w-3.5 h-3.5 text-led-amber shrink-0 mt-0.5" />
            <p className="text-text-primary">{t(currentStop.howToUse)}</p>
          </div>

          {/* Final Stop Quick Launchpad */}
          {isLast && (
            <div className="grid grid-cols-1 gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onStartLesson1();
                }}
                className="w-full p-2.5 rounded-xl border border-led-cyan bg-led-cyan/15 hover:bg-led-cyan/25 text-left transition-colors flex items-center justify-between gap-2"
              >
                <span className="text-xs font-bold text-led-cyan font-code flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>
                    {language === 'ta'
                      ? '1. Lesson 1 Start Pannalaam (Recommended)'
                      : '1. Start Lesson 1 Now (Recommended)'}
                  </span>
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-led-cyan shrink-0" />
              </button>

              <div className="grid grid-cols-3 gap-1.5 text-[10px] font-code">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenApp('constellation');
                  }}
                  className="p-2 rounded-lg border border-surface-border bg-surface-desktop hover:border-led-amber/50 text-led-amber flex flex-col items-center gap-1 text-center"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Star Map</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenIdhuEnna();
                  }}
                  className="p-2 rounded-lg border border-surface-border bg-surface-desktop hover:border-led-emerald/50 text-led-emerald flex flex-col items-center gap-1 text-center"
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>{language === 'ta' ? 'Word Help' : 'Dictionary'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenPlacement();
                  }}
                  className="p-2 rounded-lg border border-surface-border bg-surface-desktop hover:border-led-cyan/50 text-text-secondary flex flex-col items-center gap-1 text-center"
                >
                  <Compass className="w-3.5 h-3.5 text-led-cyan" />
                  <span>{language === 'ta' ? 'Skip Quiz' : 'Fast-Track'}</span>
                </button>
              </div>
            </div>
          )}

          {/* Step Progress Dots */}
          <div className="flex items-center justify-center gap-1 pt-1 flex-wrap">
            {TOUR_STOPS.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Go to tour stop ${idx + 1}: ${t(s.chapter)}`}
                title={`${idx + 1}. ${t(s.chapter)}`}
                onClick={() => setStepIdx(idx)}
                className={`h-1.5 rounded-full transition-all ${
                  idx === stepIdx
                    ? 'w-4 bg-led-cyan'
                    : idx < stepIdx
                      ? 'w-1.5 bg-led-emerald'
                      : 'w-1.5 bg-surface-border hover:bg-text-muted'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Footer Controls */}
        <div className="px-3.5 py-2.5 bg-surface-panel-alt border-t border-surface-border flex items-center justify-between gap-2 shrink-0">
          {isFirst ? (
            <button
              type="button"
              onClick={onClose}
              className="text-[11px] font-code text-text-muted hover:text-text-primary px-2 py-1"
            >
              Skip Tour
            </button>
          ) : (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
              icon={<ArrowLeft className="w-3.5 h-3.5" />}
            >
              Back
            </Button>
          )}

          {!isLast ? (
            <Button
              variant="primary"
              size="sm"
              onClick={() => setStepIdx((i) => Math.min(TOUR_STOPS.length - 1, i + 1))}
              icon={<ArrowRight className="w-3.5 h-3.5" />}
            >
              {language === 'ta' ? 'Adutha Step' : 'Next'}
            </Button>
          ) : (
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                onClose();
                onStartLesson1();
              }}
              icon={<ArrowRight className="w-3.5 h-3.5" />}
            >
              {language === 'ta' ? 'Lesson 1 Start Pannu' : 'Start Lesson 1'}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
