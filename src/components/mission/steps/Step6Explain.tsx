import { useMemo, useState } from 'react';
import { MessageSquare, ArrowRight, Award, CheckCircle2, Sparkles } from 'lucide-react';
import { useLanguage } from '../../../i18n';
import { Button, Card } from '../../ui';
import type { ConceptNode } from '../../../content/types';
import { evaluateExplanationCoverage } from '../../../engine/workmodes-evaluators';

interface Step6ExplainProps {
  node: ConceptNode;
  onSuccess: (text: string, confidence: number, selfChecked: boolean) => void;
  onContinue: () => void;
}

export function Step6Explain({ node, onSuccess, onContinue }: Step6ExplainProps) {
  const { t } = useLanguage();
  const [explanation, setExplanation] = useState('');
  const [confidence, setConfidence] = useState(4);
  const [revealedRubric, setRevealedRubric] = useState(false);
  const [selfChecked, setSelfChecked] = useState(false);

  const coverage = useMemo(
    () =>
      evaluateExplanationCoverage(
        explanation,
        node.explainItBack.keyPoints,
        node.explainItBack.rubricModelAnswer
      ),
    [explanation, node.explainItBack.keyPoints, node.explainItBack.rubricModelAnswer]
  );

  const handleReveal = () => {
    if (explanation.trim().length >= 12) {
      setRevealedRubric(true);
    }
  };

  const handleComplete = () => {
    onSuccess(explanation, confidence, true);
    onContinue();
  };

  return (
    <div className="space-y-5 max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-2 text-xs font-code text-led-cyan uppercase tracking-wider font-bold">
        <MessageSquare className="w-4 h-4" />
        <span>Step 6: Standup Explain-It-Back</span>
      </div>

      <Card className="bg-surface-panel-alt border-surface-border">
        <h3 className="text-sm font-semibold text-text-primary mb-1.5 font-ui">
          {t(node.explainItBack.prompt)}
        </h3>
        <p className="text-xs text-text-secondary leading-relaxed font-ui">
          Explaining concepts in your own words (English or Tanglish) builds genuine fluency and interview readiness.
        </p>
      </Card>

      {/* Explanation Textarea */}
      <div className="space-y-2">
        <textarea
          value={explanation}
          onChange={(e) => setExplanation(e.target.value)}
          placeholder="Explain here in your own words (e.g. 'In Python, variables are sticky notes on heap objects...')"
          rows={4}
          className="w-full bg-surface-desktop border border-surface-border rounded-xl p-3.5 text-xs font-ui text-text-primary focus:outline-none focus:border-led-cyan placeholder:text-text-muted leading-relaxed"
        />

        {/* Live Concept Coverage Meter */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs px-1">
          <div className="flex items-center gap-2 font-code text-[11px]">
            <Sparkles className="w-3.5 h-3.5 text-led-cyan" />
            <span className="text-text-secondary">
              Key Idea Coverage:{' '}
              <strong
                className={
                  coverage.coverageRatio >= 0.5 ? 'text-led-emerald' : 'text-led-amber'
                }
              >
                {coverage.matchedIndices.length} / {coverage.totalPoints}
              </strong>
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-text-muted">
            <span>Your confidence:</span>
            {[1, 2, 3, 4, 5].map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setConfidence(level)}
                className={`w-6 h-6 rounded border text-[11px] font-code transition-colors ${
                  confidence >= level
                    ? 'bg-led-cyan/20 border-led-cyan text-led-cyan font-bold'
                    : 'border-surface-border text-text-muted'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Button to Reveal Rubric */}
      {!revealedRubric && (
        <div className="flex justify-end">
          <Button
            variant="secondary"
            size="md"
            disabled={explanation.trim().length < 12}
            onClick={handleReveal}
          >
            Compare with SDE-2 Model Answer
          </Button>
        </div>
      )}

      {/* Rubric Comparison Section */}
      {revealedRubric && (
        <div className="space-y-4 pt-2 animate-in fade-in duration-fast">
          <Card className="bg-surface-desktop border-surface-border space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs font-code text-led-emerald font-bold uppercase tracking-wider">
                <Award className="w-4 h-4" />
                <span>SDE-2 Model Answer</span>
              </div>
              <span className="text-[11px] font-code text-text-muted">
                Matched {coverage.matchedIndices.length}/{coverage.totalPoints} rubric points
              </span>
            </div>
            <p className="text-xs text-text-primary leading-relaxed font-ui">
              {t(node.explainItBack.rubricModelAnswer)}
            </p>

            {/* Key Checklist Points with live coverage highlight */}
            <div className="pt-2 border-t border-surface-border/60 space-y-1.5">
              <div className="text-[10px] font-code uppercase text-text-muted tracking-wider">
                Key SDE-2 Points:
              </div>
              <ul className="space-y-1.5 text-xs font-ui">
                {node.explainItBack.keyPoints.map((kp, idx) => {
                  const hit = coverage.matchedIndices.includes(idx);
                  return (
                    <li
                      key={idx}
                      className={`flex items-start gap-2 ${
                        hit ? 'text-led-emerald' : 'text-led-amber'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span>
                        {t(kp)}{' '}
                        {!hit && (
                          <span className="text-[10px] font-code opacity-80">
                            (Try mentioning this!)
                          </span>
                        )}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Tanglish -> Interview English Bridge */}
            <div className="pt-2 border-t border-surface-border/60 space-y-1">
              <div className="text-[10px] font-code uppercase text-led-cyan tracking-wider font-bold">
                🎤 How to say this in an SDE-2 Interview (English Phrasing):
              </div>
              <p className="text-xs text-text-primary italic leading-relaxed font-ui">
                &ldquo;{node.explainItBack.rubricModelAnswer.en}&rdquo;
              </p>
            </div>
          </Card>

          {/* Self-check checkbox */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl bg-surface-panel-alt border border-surface-border">
            <label className="flex items-center gap-2.5 cursor-pointer text-xs font-ui text-text-primary select-none">
              <input
                type="checkbox"
                checked={selfChecked}
                onChange={(e) => setSelfChecked(e.target.checked)}
                className="w-4 h-4 rounded border-surface-border bg-surface-desktop text-led-cyan focus:ring-0 cursor-pointer"
              />
              <span>I reviewed the key points and can explain this out loud.</span>
            </label>

            <Button
              variant="primary"
              size="md"
              disabled={!selfChecked && coverage.coverageRatio < 0.5}
              icon={<ArrowRight className="w-4 h-4" />}
              onClick={handleComplete}
            >
              Enter Mastery Gate
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
