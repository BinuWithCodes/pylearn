import { AlertTriangle, ArrowRight, Lightbulb } from 'lucide-react';
import { useLanguage } from '../../i18n';
import type { BilingualString } from '../../i18n/types';
import { Button } from '../ui';

interface NotYetRecoveryProps {
  altExplanation: BilingualString;
  customFeedback?: BilingualString;
  onTryAgain: () => void;
  onViewHint?: () => void;
}

export function NotYetRecovery({
  altExplanation,
  customFeedback,
  onTryAgain,
  onViewHint,
}: NotYetRecoveryProps) {
  const { t } = useLanguage();

  return (
    <div className="bg-led-amber/10 border border-led-amber/50 rounded-2xl p-4 sm:p-5 space-y-3.5 animate-in fade-in zoom-in-95 duration-fast select-none">
      {/* Warm Amber Headline */}
      <div className="flex items-center gap-2 text-led-amber font-semibold text-sm font-ui">
        <AlertTriangle className="w-4 h-4 shrink-0" />
        <span>Not yet — you're close! Take another look.</span>
      </div>

      {/* Specific Feedback */}
      {customFeedback && (
        <p className="text-xs text-text-primary leading-relaxed font-ui font-medium">
          {t(customFeedback)}
        </p>
      )}

      {/* Alternate Tanglish Mental Model */}
      <div className="bg-surface-desktop/80 p-3 rounded-xl border border-surface-border text-xs leading-relaxed space-y-1">
        <div className="text-[10px] font-code uppercase text-led-cyan tracking-wider flex items-center gap-1 font-bold">
          <Lightbulb className="w-3.5 h-3.5" />
          <span>Alternate Perspective (Idhu Enna?)</span>
        </div>
        <p className="text-text-secondary font-ui">
          {t(altExplanation)}
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-3 pt-1">
        <Button
          variant="secondary"
          size="sm"
          onClick={onTryAgain}
          icon={<ArrowRight className="w-3.5 h-3.5" />}
        >
          Try Again
        </Button>

        {onViewHint && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onViewHint}
            icon={<Lightbulb className="w-3.5 h-3.5 text-led-amber" />}
          >
            Need a Hint?
          </Button>
        )}
      </div>
    </div>
  );
}
