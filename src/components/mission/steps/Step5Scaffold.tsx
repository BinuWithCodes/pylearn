import { useState, useCallback } from 'react';
import { Hammer, CheckCircle2, ArrowRight, Lightbulb, Code2, Sparkles } from 'lucide-react';
import { useLanguage } from '../../../i18n';
import { Button, Card } from '../../ui';
import { NotYetRecovery } from '../NotYetRecovery';
import { CodeEditor } from '../../editor/CodeEditor';
import { EditorToolbar } from '../../editor/EditorToolbar';
import { TracebackDemystifier } from '../../diagnostics/TracebackDemystifier';
import { AsgiTesterPanel } from '../../ide/AsgiTesterPanel';
import { pyodideClient } from '../../../runtime/pyodide-client';
import type { ConceptNode } from '../../../content/types';
import type { PyodideStatus } from '../../../runtime/types';

interface Step5ScaffoldProps {
  node: ConceptNode;
  onSuccess: (answers: Record<string, string>) => void;
  onCodeChange?: (code: string) => void;
  onErrorChange?: (err: string | undefined) => void;
  onAttempt?: () => void;
  onContinue: () => void;
}

export function Step5Scaffold({
  node,
  onSuccess,
  onCodeChange,
  onErrorChange,
  onAttempt,
  onContinue,
}: Step5ScaffoldProps) {
  const { t } = useLanguage();

  // Phase A: Gap Fill State
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [gapEvaluated, setGapEvaluated] = useState<boolean | null>(null);

  // Phase B: Free Code Live Repair State
  const [mode, setMode] = useState<'gap' | 'code'>('gap');
  const [code, setCode] = useState(node.freeCode.starter);
  const [codeOutput, setCodeOutput] = useState<string | null>(null);
  const [codeError, setCodeError] = useState<string | null>(null);
  const [codePassed, setCodePassed] = useState(false);
  const [missCount, setMissCount] = useState(0);
  const [runtimeStatus, setRuntimeStatus] = useState<PyodideStatus>(pyodideClient.getStatus());

  const [hintIndex, setHintIndex] = useState(0);
  const [showSolutionGuide, setShowSolutionGuide] = useState(false);

  // Build live-previewed gap code by substituting ___BLANK_N___ or ___ with learner's inputs
  const renderedGapPreview = (() => {
    let text = node.gap.starterCode || '';
    node.gap.blanks.forEach((b, idx) => {
      const val = (answers[b.id] ?? '').trim();
      const displayToken = val.length > 0 ? val : `[Blank #${idx + 1}: ${b.placeholder}]`;
      const explicitToken = `___BLANK_${idx + 1}___`;
      if (text.includes(explicitToken)) {
        text = text.replace(explicitToken, displayToken);
      } else if (text.includes('___')) {
        text = text.replace('___', displayToken);
      }
    });
    return text;
  })();

  const handleInputChange = (id: string, val: string) => {
    setAnswers((prev) => ({ ...prev, [id]: val }));
    setGapEvaluated(null);
  };

  const handleCheckGap = () => {
    onAttempt?.();
    const isAllCorrect = node.gap.blanks.every(
      (b) => (answers[b.id] ?? '').trim().toLowerCase() === b.expected.trim().toLowerCase()
    );

    setGapEvaluated(isAllCorrect);
    if (isAllCorrect) {
      onSuccess(answers);
    } else {
      setMissCount((c) => c + 1);
    }
  };

  const executePythonCheck = useCallback(async (_submit: boolean) => {
    onAttempt?.();
    setCodeError(null);
    onErrorChange?.(undefined);
    setCodeOutput(null);
    setRuntimeStatus('running');

    try {
      const visibleCode = node.freeCode.visibleTests ?? '';

      // 1. Validate Python syntax cleanly without applying Step 7's separate codeChallenge rules
      const syntaxRes = await pyodideClient.checkAst(code, [], []);
      if (!syntaxRes.valid && syntaxRes.error) {
        setCodeError(syntaxRes.error);
        onErrorChange?.(syntaxRes.error);
        setCodePassed(false);
        setMissCount((c) => c + 1);
        setRuntimeStatus('ready');
        return;
      }

      // 2. Run Step 5 freeCode visible tests
      if (visibleCode.trim().length > 0) {
        const testRes = await pyodideClient.runTests(code, visibleCode, undefined);
        const outText = testRes.stdout ?? '';
        setCodeOutput(outText || 'Tests executed.');

        if (testRes.allPassed) {
          setCodePassed(true);
        } else {
          const failMsg =
            testRes.visibleTests.find((t) => !t.passed)?.message ||
            'Assertion not yet met — check edge cases.';
          setCodeError(failMsg);
          onErrorChange?.(failMsg);
          setCodePassed(false);
          setMissCount((c) => c + 1);
        }
      } else {
        const runRes = await pyodideClient.runCode(code);
        setCodeOutput(runRes.stdout || 'Code executed with return code 0.');
        setCodePassed(true);
      }

      setRuntimeStatus('ready');
    } catch (err: unknown) {
      setRuntimeStatus('ready');
      const e = err as Error & { rawTraceback?: string };
      const tb = e.rawTraceback || e.message || String(err);
      setCodeError(tb);
      onErrorChange?.(tb);
      setCodePassed(false);
      setMissCount((c) => c + 1);
    }
  }, [code, node.freeCode.visibleTests, onAttempt, onErrorChange]);

  const handleRunFreeCode = useCallback(() => executePythonCheck(false), [executePythonCheck]);
  const handleSubmitFreeCode = useCallback(() => executePythonCheck(true), [executePythonCheck]);

  return (
    <div className="space-y-5 max-w-3xl mx-auto font-ui">
      {/* Header with Mode Toggle */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-xs font-code text-led-cyan uppercase tracking-wider font-bold">
          <Hammer className="w-4 h-4" />
          <span>Step 5: Scaffold-and-Fade Live Repair</span>
        </div>

        <div className="flex items-center gap-2">
          {gapEvaluated === true && (
            <div className="flex items-center rounded-lg bg-surface-panel-alt p-0.5 border border-surface-border text-xs font-code">
              <button
                type="button"
                onClick={() => setMode('gap')}
                className={`px-2.5 py-1 rounded-md transition-colors ${
                  mode === 'gap' ? 'bg-surface-desktop text-led-cyan font-bold' : 'text-text-muted'
                }`}
              >
                1. Gap Fill
              </button>
              <button
                type="button"
                onClick={() => setMode('code')}
                className={`px-2.5 py-1 rounded-md transition-colors ${
                  mode === 'code' ? 'bg-surface-desktop text-led-cyan font-bold' : 'text-text-muted'
                }`}
              >
                2. Live Code
              </button>
            </div>
          )}

          {node.freeCode.hints.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              icon={<Lightbulb className="w-3.5 h-3.5 text-led-amber" />}
              onClick={() => setHintIndex((h) => Math.min(h + 1, node.freeCode.hints.length))}
            >
              Hint ({hintIndex}/{node.freeCode.hints.length})
            </Button>
          )}
        </div>
      </div>

      {/* Hints display if unlocked */}
      {hintIndex > 0 && (
        <div className="bg-led-amber/10 border border-led-amber/40 p-3 rounded-xl text-xs space-y-1 font-ui animate-in fade-in duration-fast">
          <span className="font-code text-[10px] text-led-amber font-bold uppercase tracking-wider">
            Hint Level {hintIndex}:
          </span>
          <p className="text-text-primary">{t(node.freeCode.hints[hintIndex - 1])}</p>
        </div>
      )}

      {/* PHASE A: Gap Fill Form */}
      {mode === 'gap' && (
        <div className="space-y-4">
          <p className="text-xs text-text-primary leading-relaxed font-ui font-medium">
            {t(node.gap.prompt)}
          </p>

          <Card className="bg-surface-desktop border-surface-border p-4 font-code text-xs space-y-3">
            <div className="flex items-center justify-between text-[10px] uppercase text-text-muted tracking-wider">
              <span>Fill in the missing pieces inside this code:</span>
              <span className="text-led-cyan">Live Code Preview</span>
            </div>

            {renderedGapPreview && (
              <pre className="p-3 rounded-lg bg-surface-panel-alt border border-surface-border text-text-primary overflow-x-auto leading-relaxed select-text">
                {renderedGapPreview}
              </pre>
            )}

            <div className="space-y-3 pt-1">
              {node.gap.blanks.map((blank, i) => (
                <div key={blank.id} className="flex flex-col sm:flex-row sm:items-center gap-2">
                  <span className="text-led-cyan text-[11px] min-w-[88px] font-semibold">
                    Blank #{i + 1}:
                  </span>
                  <input
                    type="text"
                    value={answers[blank.id] ?? ''}
                    onChange={(e) => handleInputChange(blank.id, e.target.value)}
                    placeholder={`Type ${blank.placeholder}...`}
                    className="flex-1 bg-surface-panel-alt border border-surface-border rounded-lg px-3 py-1.5 text-xs font-code text-text-primary focus:outline-none focus:border-led-cyan placeholder:text-text-muted"
                  />
                </div>
              ))}
            </div>
          </Card>

          <div className="flex items-center justify-between pt-2">
            <Button
              variant="secondary"
              size="md"
              onClick={handleCheckGap}
            >
              Verify Token Fill
            </Button>
          </div>

          {gapEvaluated === false && (
            <NotYetRecovery
              altExplanation={node.notYet.altExplanation}
              customFeedback={{
                en: 'Check the exact token name or syntax required in the blank.',
                ta: 'Blank-la sariyaana token name or syntax irukkaa nu check pannunga.',
              }}
              onTryAgain={() => setGapEvaluated(null)}
              onViewHint={() => setHintIndex((h) => Math.min(h + 1, node.freeCode.hints.length))}
            />
          )}

          {gapEvaluated === true && (
            <div className="bg-led-emerald/10 border border-led-emerald/50 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-in fade-in duration-fast">
              <div className="flex items-center gap-2 text-xs font-bold text-led-emerald font-ui">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Token completed cleanly! Advance to live Python repair.</span>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="primary"
                  size="md"
                  icon={<Code2 className="w-4 h-4" />}
                  onClick={() => setMode('code')}
                >
                  Write Live Python
                </Button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* PHASE B: Live CodeMirror 6 Python Repair */}
      {mode === 'code' && (
        <div className="space-y-4">
          <p className="text-xs text-text-primary leading-relaxed font-ui font-medium">
            Now implement and verify the live Python code in Pyodide. Click <strong>Run</strong> (or <strong>Submit CI</strong>) to pass into Standup.
          </p>

          <div className="border border-surface-border rounded-xl overflow-hidden bg-surface-desktop">
            <EditorToolbar
              onRun={handleRunFreeCode}
              onSubmit={handleSubmitFreeCode}
              onReset={() => setCode(node.freeCode.starter)}
              isRunning={runtimeStatus === 'running'}
              status={runtimeStatus}
              hintsCount={hintIndex}
              maxHints={node.freeCode.hints.length}
              onUseHint={() => setHintIndex((h) => Math.min(h + 1, node.freeCode.hints.length))}
            />
            <CodeEditor
              value={code}
              onChange={(val) => {
                setCode(val);
                onCodeChange?.(val);
              }}
              onRun={handleRunFreeCode}
              minHeight="180px"
            />
          </div>

          {/* Adaptive Down-Scaffold Helper after 2 misses */}
          {missCount >= 2 && !codePassed && (
            <div className="p-3.5 rounded-xl bg-led-amber/10 border border-led-amber/40 space-y-2.5">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2 text-xs font-code font-bold text-led-amber">
                  <Sparkles className="w-4 h-4 shrink-0" />
                  <span>Beginner Support Unlocked (No Shame — Learn Step by Step!)</span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowSolutionGuide((v) => !v)}
                  className="text-[11px] font-code px-2 py-0.5 rounded border border-led-amber/50 text-led-amber hover:bg-led-amber/15 transition-colors"
                >
                  {showSolutionGuide ? 'Hide Guided Solution' : 'Peek at Working Example'}
                </button>
              </div>
              <p className="text-xs text-text-secondary leading-relaxed">
                {node.freeCode.hints.length > 0
                  ? t(node.freeCode.hints[Math.min(hintIndex, node.freeCode.hints.length - 1)])
                  : t(node.notYet.altExplanation)}
              </p>
              {showSolutionGuide && (
                <pre className="p-3 rounded-lg bg-surface-desktop border border-surface-border text-[11px] font-code text-led-emerald overflow-x-auto leading-relaxed">
                  {node.freeCode.solution}
                </pre>
              )}
            </div>
          )}

          {/* Diagnostic Error Card */}
          {codeError && (
            <TracebackDemystifier rawTraceback={codeError} />
          )}

          {/* Live FastAPI / ASGI Request Tester for P3 endpoints */}
          {(node.phase === 'P3' || code.includes('FastAPI(')) && (
            <AsgiTesterPanel code={code} />
          )}

          {/* Successful Execution Feedback */}
          {codePassed && !codeError && (
            <div className="bg-led-emerald/10 border border-led-emerald/50 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-in fade-in duration-fast">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-bold text-led-emerald font-ui">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Python code verified cleanly in Pyodide runtime!</span>
                </div>
                {codeOutput && (
                  <p className="text-[11px] font-code text-text-secondary">
                    stdout: {codeOutput.slice(0, 100)}
                  </p>
                )}
              </div>

              <Button
                variant="primary"
                size="md"
                icon={<ArrowRight className="w-4 h-4" />}
                onClick={onContinue}
              >
                Continue to Standup
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
