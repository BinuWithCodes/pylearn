import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, ChevronDown, ChevronUp, Sparkles, Terminal, Lightbulb } from 'lucide-react';
import { useLanguage } from '../../i18n';
import { demystify, parseTraceback } from './traceback-parser';
import { Button } from '../ui';

export interface TracebackDemystifierProps {
  rawTraceback: string;
  errorType?: string;
  errorMessage?: string;
  lineNumber?: number;
  className?: string;
}

export function TracebackDemystifier({
  rawTraceback,
  className = '',
}: TracebackDemystifierProps) {
  const { t, language } = useLanguage();
  const [isRawOpen, setIsRawOpen] = useState(false);
  const [showTanglishCard, setShowTanglishCard] = useState(false);

  const parsed = parseTraceback(rawTraceback);
  const info = demystify(parsed);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.2 }}
      className={`rounded-2xl border border-led-amber/40 bg-surface-panel p-4 md:p-5 shadow-[0_10px_30px_rgba(245,158,11,0.08)] space-y-4 font-ui text-text-primary ${className}`}
    >
      {/* Warm Amber Headline */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-led-amber/15 border border-led-amber/40 text-led-amber shrink-0">
            <AlertTriangle className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-code text-[11px] font-bold uppercase tracking-wider text-led-amber">
                {info.meta.errorType}
              </span>
              {info.parsed.lineNumber && (
                <span className="font-code text-[11px] px-1.5 py-0.5 rounded bg-surface-desktop text-text-secondary border border-surface-border">
                  Line {info.parsed.lineNumber}
                </span>
              )}
            </div>
            <h4 className="text-sm font-semibold text-text-primary mt-0.5">
              {t(info.headline)}
            </h4>
          </div>
        </div>

        {language === 'en' && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowTanglishCard((prev) => !prev)}
            icon={<Sparkles className="w-3.5 h-3.5 text-led-amber" />}
            className="text-[11px] font-code text-led-amber hover:bg-led-amber/10 shrink-0"
          >
            Idhu enna?
          </Button>
        )}
      </div>

      {/* Tanglish Inline Expansion */}
      <AnimatePresence>
        {showTanglishCard && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden bg-led-amber/10 border border-led-amber/30 rounded-xl p-3 text-xs space-y-1.5"
          >
            <div className="font-code text-[10px] text-led-amber uppercase tracking-wider font-bold">
              Tanglish Intuition Card
            </div>
            <p className="text-text-primary leading-relaxed">
              {info.explanation.ta}
            </p>
            <p className="text-text-secondary italic">
              Kadai Analogy: "{info.analogy.ta}"
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Plain Explanation & Real-World Kadai Analogy */}
      <div className="space-y-2 text-xs leading-relaxed">
        <p className="text-text-primary">
          {t(info.explanation)}
        </p>

        <div className="p-3 rounded-xl bg-surface-desktop/70 border border-surface-border flex items-start gap-2.5">
          <span className="text-sm shrink-0">🏪</span>
          <div>
            <span className="font-code text-[10px] text-led-cyan uppercase font-bold tracking-wider block mb-0.5">
              Kadai Mental Model
            </span>
            <p className="text-text-secondary">
              {t(info.analogy)}
            </p>
          </div>
        </div>
      </div>

      {/* Pictorial Cue */}
      {info.pictorialCue && (
        <div className="p-2.5 rounded-xl bg-surface-desktop border border-surface-border font-code text-[11px] text-led-cyan flex items-center justify-center overflow-x-auto select-all">
          <span>{info.pictorialCue}</span>
        </div>
      )}

      {/* Actionable Next Step Suggestion */}
      <div className="flex items-start gap-2 p-2.5 rounded-xl bg-led-emerald/10 border border-led-emerald/30 text-xs">
        <Lightbulb className="w-4 h-4 text-led-emerald shrink-0 mt-0.5" />
        <div>
          <span className="font-code text-[10px] text-led-emerald uppercase font-bold tracking-wider block">
            Suggested Next Step
          </span>
          <p className="text-text-primary">
            {t(info.fixSuggestion)}
          </p>
        </div>
      </div>

      {/* Collapsible Inspect Raw Traceback Drawer */}
      <div className="border-t border-surface-border pt-2">
        <button
          type="button"
          onClick={() => setIsRawOpen((o) => !o)}
          className="w-full flex items-center justify-between text-xs text-text-muted hover:text-text-primary py-1 font-code transition-colors"
        >
          <div className="flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-led-cyan" />
            <span>Inspect Raw Python Traceback</span>
          </div>
          {isRawOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>

        <AnimatePresence>
          {isRawOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mt-2"
            >
              <pre className="p-3 rounded-xl bg-surface-desktop border border-surface-border font-code text-[11px] text-text-secondary overflow-x-auto max-h-48 leading-relaxed select-text">
                {rawTraceback}
              </pre>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
