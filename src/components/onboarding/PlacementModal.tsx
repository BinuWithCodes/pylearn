import { useState } from 'react';
import { X, CheckCircle2, Compass, ShieldCheck } from 'lucide-react';
import { Button } from '../ui';
import { ONBOARDING_DIAGNOSTIC, PHASE_TEST_OUTS, evaluateDiagnostic } from '../../engine/placement';

interface PlacementModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPlacementApplied?: (result: { p0Passed: boolean; p1Passed: boolean; xpAwarded: number }) => void;
}

export function PlacementModal({
  isOpen,
  onClose,
  onPlacementApplied,
}: PlacementModalProps) {
  const [tab, setTab] = useState<'diagnostic' | 'test-out'>('diagnostic');
  const [selectedTestOutPhase, setSelectedTestOutPhase] = useState<'P0' | 'P1'>('P0');
  const [testOutAnswers, setTestOutAnswers] = useState<Record<string, string>>({});
  const [testOutResult, setTestOutResult] = useState<{ passed: boolean; score: number; xp: number } | null>(null);

  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [result, setResult] = useState<{
    p0Passed: boolean;
    p1Passed: boolean;
    scorePercent: number;
    totalXpAwarded: number;
  } | null>(null);

  if (!isOpen) return null;

  const activeExam = PHASE_TEST_OUTS[selectedTestOutPhase];
  const allTestOutAnswered = activeExam ? activeExam.questions.every((q) => !!testOutAnswers[q.id]) : false;

  const handleSubmitTestOut = () => {
    if (!activeExam) return;
    const correctCount = activeExam.questions.filter(
      (q) => q.options.find((opt) => opt.id === testOutAnswers[q.id])?.isCorrect
    ).length;
    const score = Math.round((correctCount / activeExam.questions.length) * 100);
    const passed = score >= activeExam.passingScorePercent;
    setTestOutResult({ passed, score, xp: passed ? activeExam.xpAward : 0 });
  };

  const handleApplyTestOut = () => {
    if (testOutResult?.passed && onPlacementApplied) {
      onPlacementApplied({
        p0Passed: selectedTestOutPhase === 'P0',
        p1Passed: selectedTestOutPhase === 'P1',
        xpAwarded: testOutResult.xp,
      });
    }
    onClose();
  };

  const handleSelectOption = (questionId: string, optionId: string) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionId,
    }));
  };

  const handleSubmit = () => {
    const res = evaluateDiagnostic(answers);
    setResult(res);
    setIsSubmitted(true);
  };

  const handleAcceptPlacement = () => {
    if (result && onPlacementApplied) {
      onPlacementApplied({
        p0Passed: result.p0Passed,
        p1Passed: result.p1Passed,
        xpAwarded: result.totalXpAwarded,
      });
    }
    onClose();
  };

  const allAnswered = ONBOARDING_DIAGNOSTIC.every((q) => !!answers[q.id]);

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
      <div className="w-full max-w-xl bg-surface-panel-alt rounded-2xl border border-surface-border shadow-2xl p-4 sm:p-6 space-y-5 max-h-[90dvh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-surface-border">
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-led-cyan" />
            <div>
              <h3 className="text-sm font-bold text-text-primary">
                Onboarding Placement & Fast-Track
              </h3>
              <p className="text-xs text-text-secondary">
                Already know Python? Test out of P0 & P1 with full XP credit
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-text-muted hover:text-text-primary transition-colors p-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mode Switcher */}
        <div className="flex items-center gap-1.5 p-1 bg-surface-desktop rounded-xl border border-surface-border">
          <button
            type="button"
            onClick={() => setTab('diagnostic')}
            className={`flex-1 py-1.5 rounded-lg text-xs font-code transition-colors ${
              tab === 'diagnostic'
                ? 'bg-led-cyan text-text-inverse font-bold'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            Onboarding Placement (P0–P1)
          </button>
          <button
            type="button"
            onClick={() => setTab('test-out')}
            className={`flex-1 py-1.5 rounded-lg text-xs font-code transition-colors ${
              tab === 'test-out'
                ? 'bg-led-cyan text-text-inverse font-bold'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            Phase Test-Out Gate
          </button>
        </div>

        {tab === 'test-out' ? (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              {(['P0', 'P1'] as const).map((pid) => (
                <button
                  key={pid}
                  type="button"
                  onClick={() => {
                    setSelectedTestOutPhase(pid);
                    setTestOutResult(null);
                  }}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-code ${
                    selectedTestOutPhase === pid
                      ? 'border-led-emerald bg-led-emerald/15 text-led-emerald font-bold'
                      : 'border-surface-border bg-surface-desktop text-text-secondary'
                  }`}
                >
                  {pid} Test-Out ({PHASE_TEST_OUTS[pid].passingScorePercent}% required)
                </button>
              ))}
            </div>

            {activeExam && !testOutResult && (
              <div className="space-y-4">
                <div className="p-3 bg-surface-desktop rounded-xl border border-surface-border text-xs space-y-1">
                  <div className="font-bold text-text-primary flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-led-emerald" />
                    <span>{activeExam.title}</span>
                  </div>
                  <p className="text-text-secondary">{activeExam.description}</p>
                </div>

                {activeExam.questions.map((q, idx) => (
                  <div key={q.id} className="p-4 bg-surface-desktop rounded-xl border border-surface-border space-y-2.5">
                    <span className="text-[10px] font-code text-led-cyan">Q{idx + 1} • {q.phaseTarget}</span>
                    <p className="text-xs font-bold text-text-primary">{q.prompt}</p>
                    <p className="text-xs text-led-amber font-code">💡 {q.tanglishPrompt}</p>
                    <div className="space-y-1.5 pt-1">
                      {q.options.map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setTestOutAnswers((prev) => ({ ...prev, [q.id]: opt.id }))}
                          className={`w-full text-left p-2.5 rounded-lg border text-xs font-code transition-colors ${
                            testOutAnswers[q.id] === opt.id
                              ? 'border-led-cyan bg-led-cyan/10 text-text-primary'
                              : 'border-surface-border bg-surface-panel text-text-secondary'
                          }`}
                        >
                          {opt.text}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}

                <div className="flex justify-end">
                  <Button
                    variant="primary"
                    size="sm"
                    disabled={!allTestOutAnswered}
                    onClick={handleSubmitTestOut}
                    className="text-xs font-code"
                  >
                    Grade Phase Test-Out
                  </Button>
                </div>
              </div>
            )}

            {testOutResult && (
              <div className="p-5 bg-surface-desktop rounded-xl border border-surface-border text-center space-y-3">
                <div className={`text-sm font-bold font-code ${testOutResult.passed ? 'text-led-emerald' : 'text-led-amber'}`}>
                  {testOutResult.passed
                    ? `Test-Out Cleared (${testOutResult.score}%) — +${testOutResult.xp} XP!`
                    : `Not yet (${testOutResult.score}% — need 85%). Explore the ${selectedTestOutPhase} nodes to sharpen fundamentals!`}
                </div>
                {testOutResult.passed ? (
                  <Button variant="primary" size="sm" onClick={handleApplyTestOut} className="text-xs font-code">
                    Apply {selectedTestOutPhase} Test-Out &amp; Unlock Next Phase
                  </Button>
                ) : (
                  <Button variant="secondary" size="sm" onClick={() => setTestOutResult(null)} className="text-xs font-code">
                    Retry Test-Out
                  </Button>
                )}
              </div>
            )}
          </div>
        ) : !isSubmitted ? (
          <div className="space-y-5">
            {ONBOARDING_DIAGNOSTIC.map((q, idx) => (
              <div
                key={q.id}
                className="p-4 bg-surface-desktop rounded-xl border border-surface-border space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-code px-2 py-0.5 rounded bg-led-cyan/10 text-led-cyan border border-led-cyan/20">
                    QUESTION {idx + 1} ({q.phaseTarget})
                  </span>
                </div>
                <p className="text-xs font-bold text-text-primary">{q.prompt}</p>
                <p className="text-xs text-led-amber font-code">💡 {q.tanglishPrompt}</p>

                <div className="space-y-2 pt-1">
                  {q.options.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleSelectOption(q.id, opt.id)}
                      className={`w-full text-left p-3 rounded-lg border text-xs font-code transition-all ${
                        answers[q.id] === opt.id
                          ? 'border-led-cyan bg-led-cyan/10 text-text-primary'
                          : 'border-surface-border bg-surface-panel text-text-secondary hover:border-surface-border/80'
                      }`}
                    >
                      {opt.text}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            <div className="flex justify-end gap-3 pt-2">
              <Button variant="secondary" size="sm" onClick={onClose} className="text-xs font-code">
                Skip Diagnostic (Start at P0)
              </Button>
              <Button
                variant="primary"
                size="sm"
                disabled={!allAnswered}
                onClick={handleSubmit}
                className="text-xs font-code"
              >
                Submit Placement Diagnostic
              </Button>
            </div>
          </div>
        ) : (
          /* Results Card */
          <div className="space-y-4 text-center py-4">
            <div className="w-12 h-12 mx-auto rounded-full bg-led-emerald/20 border border-led-emerald/40 flex items-center justify-center text-led-emerald">
              <CheckCircle2 className="w-6 h-6" />
            </div>

            <div className="space-y-1">
              <h4 className="text-base font-bold text-text-primary">
                Diagnostic Complete: {result?.scorePercent}% Score
              </h4>
              <p className="text-xs text-text-secondary">
                {result?.p0Passed && result?.p1Passed
                  ? 'Congratulations! You proved solid mastery in Terminal, Git, and Python memory models.'
                  : result?.p0Passed
                  ? 'Great work! You demonstrated mastery in P0 desk setup and Git.'
                  : 'Diagnostic evaluated. Starting from Phase 0 will give you strong fundamentals.'}
              </p>
            </div>

            <div className="p-4 bg-surface-desktop rounded-xl border border-surface-border text-xs font-code space-y-1.5 text-left">
              <div className="flex justify-between">
                <span>Phase 0 (Desk Setup & Git):</span>
                <span className={result?.p0Passed ? 'text-led-emerald font-bold' : 'text-text-muted'}>
                  {result?.p0Passed ? 'TESTED OUT (+1,200 XP)' : 'Needs Practice'}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Phase 1 (Python Memory & Hash):</span>
                <span className={result?.p1Passed ? 'text-led-emerald font-bold' : 'text-text-muted'}>
                  {result?.p1Passed ? 'TESTED OUT (+2,500 XP)' : 'Needs Practice'}
                </span>
              </div>
              <div className="border-t border-surface-border pt-1.5 flex justify-between font-bold text-led-cyan">
                <span>Total XP Awarded:</span>
                <span>+{result?.totalXpAwarded} XP</span>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <Button
                variant="primary"
                size="sm"
                onClick={handleAcceptPlacement}
                className="w-full text-xs font-code"
              >
                Apply Placement & Update Rank
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
