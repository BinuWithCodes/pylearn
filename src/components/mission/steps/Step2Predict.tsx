import { useState } from 'react';
import { HelpCircle, CheckCircle2, ArrowRight } from 'lucide-react';
import { useLanguage } from '../../../i18n';
import { Button, Card } from '../../ui';
import { NotYetRecovery } from '../NotYetRecovery';
import type { ConceptNode } from '../../../content/types';

interface Step2PredictProps {
  node: ConceptNode;
  savedChoice: number | null;
  onRecordPredict: (choice: number, isCorrect: boolean) => void;
  onContinue: () => void;
}

export function Step2Predict({
  node,
  savedChoice,
  onRecordPredict,
  onContinue,
}: Step2PredictProps) {
  const { t } = useLanguage();
  const [selectedChoice, setSelectedChoice] = useState<number | null>(savedChoice);
  const [hasSubmitted, setHasSubmitted] = useState<boolean>(savedChoice !== null);

  const isCorrect = selectedChoice === node.predictOutput.answer;

  const handleSelectOption = (index: number) => {
    setSelectedChoice(index);
    setHasSubmitted(true);
    onRecordPredict(index, index === node.predictOutput.answer);
  };

  const handleTryAgain = () => {
    setSelectedChoice(null);
    setHasSubmitted(false);
  };

  return (
    <div className="space-y-5 max-w-3xl mx-auto">
      {/* 1. Header */}
      <div className="flex items-center gap-2 text-xs font-code text-led-cyan uppercase tracking-wider font-bold">
        <HelpCircle className="w-4 h-4" />
        <span>Step 2: Predict the Outcome</span>
      </div>

      {/* 2. Code Snippet to Predict */}
      <Card className="bg-surface-desktop border-surface-border font-code text-xs p-4">
        <div className="text-[10px] uppercase text-text-muted tracking-wider mb-2">
          Inspect this snippet carefully:
        </div>
        <pre className="text-text-primary overflow-x-auto leading-relaxed">
          {node.predictOutput.snippet}
        </pre>
      </Card>

      {/* 3. Question Prompt */}
      <div className="font-ui font-semibold text-sm text-text-primary">
        {t(node.predictOutput.question)}
      </div>

      {/* 4. Options Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {node.predictOutput.options.map((opt, idx) => {
          const isSelected = selectedChoice === idx;
          const isAnswer = idx === node.predictOutput.answer;

          let optionStyle = 'bg-surface-panel-alt border-surface-border text-text-primary hover:border-led-cyan hover:bg-surface-panel-hover';

          if (hasSubmitted) {
            if (isSelected) {
              optionStyle = isCorrect
                ? 'bg-led-emerald/15 border-led-emerald text-led-emerald font-bold'
                : 'bg-led-amber/15 border-led-amber text-led-amber font-bold';
            } else if (isAnswer && !isCorrect) {
              optionStyle = 'bg-surface-panel-alt border-surface-border text-text-muted opacity-60';
            }
          }

          return (
            <button
              key={idx}
              type="button"
              disabled={hasSubmitted && isCorrect}
              onClick={() => handleSelectOption(idx)}
              className={`
                p-3.5 rounded-xl border text-left font-ui text-xs transition-all select-none
                ${optionStyle}
              `}
            >
              <div className="flex items-center justify-between gap-2">
                <span>{t(opt)}</span>
                {hasSubmitted && isSelected && isCorrect && (
                  <CheckCircle2 className="w-4 h-4 text-led-emerald shrink-0" />
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* 5. Feedback State */}
      {hasSubmitted && (
        <div className="pt-2">
          {isCorrect ? (
            <div className="bg-led-emerald/10 border border-led-emerald/50 rounded-2xl p-4 flex items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-bold text-led-emerald font-ui flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Spot-on! Your mental model is accurate.</span>
                </div>
                <p className="text-xs text-text-secondary font-ui">
                  Ready to see how SDE-2s implement this pattern in production.
                </p>
              </div>

              <Button
                variant="primary"
                size="md"
                icon={<ArrowRight className="w-4 h-4" />}
                onClick={onContinue}
              >
                Continue to Theater
              </Button>
            </div>
          ) : (
            <NotYetRecovery
              altExplanation={node.notYet.altExplanation}
              customFeedback={node.predictOutput.feedback}
              onTryAgain={handleTryAgain}
            />
          )}
        </div>
      )}
    </div>
  );
}
