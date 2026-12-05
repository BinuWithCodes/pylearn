import { useState } from 'react';
import { HelpCircle, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';
import { Button } from '../../ui';
import { useLanguage } from '../../../i18n';
import type { PredictChallenge } from '../../../content/sim-types';

interface PredictModalProps {
  challenge: PredictChallenge;
  onContinue: () => void;
}

export function PredictModal({ challenge, onContinue }: PredictModalProps) {
  const { t } = useLanguage();
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);

  const isCorrect = selectedOption === challenge.correctAnswer;

  const handleSelect = (idx: number) => {
    if (hasAnswered) return;
    setSelectedOption(idx);
    setHasAnswered(true);
  };

  return (
    <div className="p-4 rounded-xl bg-surface-panel-alt border border-led-cyan/40 space-y-4 shadow-xl">
      <div className="flex items-center gap-2 text-xs font-code text-led-cyan uppercase font-bold tracking-wider">
        <HelpCircle className="w-4 h-4" />
        <span>Execution Paused • Predict The Outcome</span>
      </div>

      <p className="text-sm font-medium text-text-primary">
        {t(challenge.question)}
      </p>

      {/* Options list */}
      <div className="space-y-2">
        {challenge.options.map((opt, idx) => {
          const isSelected = selectedOption === idx;
          let btnStyle = 'bg-surface-desktop border-surface-border text-text-secondary hover:border-led-cyan/50';

          if (hasAnswered) {
            if (idx === challenge.correctAnswer) {
              btnStyle = 'bg-led-emerald/15 border-led-emerald text-led-emerald font-semibold';
            } else if (isSelected) {
              btnStyle = 'bg-led-amber/15 border-led-amber text-led-amber';
            }
          }

          return (
            <button
              key={idx}
              onClick={() => handleSelect(idx)}
              disabled={hasAnswered}
              className={`w-full text-left p-2.5 rounded-lg border text-xs font-code transition-all flex items-center justify-between ${btnStyle}`}
            >
              <span>{t(opt)}</span>
              {hasAnswered && idx === challenge.correctAnswer && (
                <CheckCircle2 className="w-4 h-4 text-led-emerald shrink-0" />
              )}
              {hasAnswered && isSelected && idx !== challenge.correctAnswer && (
                <AlertCircle className="w-4 h-4 text-led-amber shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      {/* Feedback banner */}
      {hasAnswered && (
        <div
          className={`p-3 rounded-lg border text-xs leading-relaxed space-y-1 ${
            isCorrect
              ? 'bg-led-emerald/10 border-led-emerald/40 text-led-emerald'
              : 'bg-led-amber/10 border-led-amber/40 text-text-primary'
          }`}
        >
          <div className="font-semibold font-code uppercase text-[10px]">
            {isCorrect ? 'Spot On!' : 'Not Yet'}
          </div>
          <div>{t(challenge.feedback)}</div>
        </div>
      )}

      {hasAnswered && (
        <div className="flex justify-end pt-1">
          <Button
            variant="primary"
            size="sm"
            onClick={onContinue}
            className="gap-1.5 text-xs font-code"
          >
            <span>Resume Trace</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Button>
        </div>
      )}
    </div>
  );
}
