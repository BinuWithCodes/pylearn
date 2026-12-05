import { useState, useCallback } from 'react';
import { ShieldCheck, ArrowRight, CheckCircle2, Code2 } from 'lucide-react';
import { useLanguage } from '../../../i18n';
import { Button, Card } from '../../ui';
import { NotYetRecovery } from '../NotYetRecovery';
import { CodeEditor } from '../../editor/CodeEditor';
import { EditorToolbar } from '../../editor/EditorToolbar';
import { TestResultsPanel } from '../../ide/TestResultsPanel';
import { TracebackDemystifier } from '../../diagnostics/TracebackDemystifier';
import { pyodideClient } from '../../../runtime/pyodide-client';
import type { ConceptNode } from '../../../content/types';
import type { TestOutcome, PyodideStatus } from '../../../runtime/types';

interface Step7MasteryProps {
  node: ConceptNode;
  onRecordMastery: (choice: number, isCorrect: boolean, passMark: number) => void;
  onCodeChange?: (code: string) => void;
  onErrorChange?: (err: string | undefined) => void;
  onAttempt?: () => void;
  onContinue: () => void;
}

function describeAstRule(rule: string, language: 'en' | 'ta'): string {
  const map: Record<string, { en: string; ta: string }> = {
    FunctionDef: { en: 'Define a function using `def ...:`', ta: '`def ...:` pottu oru function ezhudhunga' },
    AsyncFunctionDef: { en: 'Define an async function using `async def ...:`', ta: '`async def ...:` function ezhudhunga' },
    ClassDef: { en: 'Define a class using `class ...:`', ta: '`class ...:` pottu oru class ezhudhunga' },
    For: { en: 'Use a `for` loop to iterate', ta: '`for` loop use pannunga' },
    While: { en: 'Use a `while` loop', ta: '`while` loop use pannunga' },
    If: { en: 'Use an `if` condition check', ta: '`if` condition check podunga' },
    Try: { en: 'Use `try:` / `except:` to handle errors safely', ta: '`try:` / `except:` pottu error handle pannunga' },
    Raise: { en: 'Use `raise ...` to signal an error', ta: '`raise ...` use panni error report pannunga' },
    Return: { en: 'Use `return ...` to send back your answer', ta: '`return ...` pottu answer anuppunga' },
    With: { en: 'Use a `with ...:` block for safe auto-closing', ta: '`with ...:` block use pannunga' },
    Yield: { en: 'Use `yield` inside your generator/lifespan', ta: '`yield` keyword use pannunga' },
    Is: { en: 'Use the `is` keyword (e.g. `x is None`)', ta: '`is` keyword use pannunga (e.g. `is None`)' },
    ListComp: { en: 'Use a list comprehension `[... for ... in ...]`', ta: 'List comprehension `[... for ...]` use pannunga' },
    DictComp: { en: 'Use a dict comprehension `{k: v for ...}`', ta: 'Dict comprehension `{k: v for ...}` use pannunga' },
  };
  if (map[rule]) return map[rule][language];
  if (rule.startsWith('ImportFrom:')) {
    const mod = rule.split(':')[1];
    return language === 'ta'
      ? `\`from ${mod} import ...\` add pannunga`
      : `Import from \`${mod}\` (\`from ${mod} import ...\`)`;
  }
  if (rule.startsWith('Import:')) {
    const mod = rule.split(':')[1];
    return language === 'ta' ? `\`import ${mod}\` add pannunga` : `Import \`${mod}\` (\`import ${mod}\`)`;
  }
  return rule;
}

export function Step7Mastery({
  node,
  onRecordMastery,
  onCodeChange,
  onErrorChange,
  onAttempt,
  onContinue,
}: Step7MasteryProps) {
  const { t, language } = useLanguage();
  const { challenge, codeChallenge, passMark } = node.masteryCheck;

  // MCQ State
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);

  // Live Code Mastery State
  const [code, setCode] = useState(codeChallenge?.starter ?? '');
  const [testResults, setTestResults] = useState<{
    visibleTests: TestOutcome[];
    hiddenTests?: TestOutcome[];
    allPassed: boolean;
    score: number;
  } | null>(null);
  const [codeError, setCodeError] = useState<string | null>(null);
  const [runtimeStatus, setRuntimeStatus] = useState<PyodideStatus>(pyodideClient.getStatus());

  const isMcqCorrect = selectedChoice === challenge.answer;

  const handleSelectOption = (idx: number) => {
    setSelectedChoice(idx);
    setHasSubmitted(true);
    onRecordMastery(idx, idx === challenge.answer, passMark);
  };

  const handleTryAgain = () => {
    setSelectedChoice(null);
    setHasSubmitted(false);
  };

  // Run visible tests only
  const handleRunVisibleCode = useCallback(async () => {
    if (!codeChallenge) return;
    onAttempt?.();
    setCodeError(null);
    onErrorChange?.(undefined);
    setRuntimeStatus('running');

    try {
      const res = await pyodideClient.runTests(code, codeChallenge.visibleTests);
      setTestResults(res);
      setRuntimeStatus('ready');
    } catch (err: unknown) {
      setRuntimeStatus('ready');
      const e = err as Error & { rawTraceback?: string };
      const tb = e.rawTraceback || e.message || String(err);
      setCodeError(tb);
      onErrorChange?.(tb);
    }
  }, [code, codeChallenge, onAttempt, onErrorChange]);

  // Submit full CI suite (AST rules + visible + hidden tests)
  const handleSubmitCiCode = useCallback(async () => {
    if (!codeChallenge) return;
    onAttempt?.();
    setCodeError(null);
    onErrorChange?.(undefined);
    setRuntimeStatus('running');

    try {
      if (codeChallenge.astRules && (codeChallenge.astRules.required?.length || codeChallenge.astRules.forbidden?.length)) {
        const astRes = await pyodideClient.checkAst(
          code,
          codeChallenge.astRules.required,
          codeChallenge.astRules.forbidden
        );
        if (!astRes.valid) {
          const missingFriendly = (astRes.missingNodes ?? []).map((r) => describeAstRule(r, language));
          const forbiddenFriendly = (astRes.forbiddenNodesFound ?? []).map((r) => describeAstRule(r, language));
          const msg = astRes.error
            ? astRes.error
            : language === 'ta'
            ? `Code structure check: ${missingFriendly.length ? `Idha add pannunga -> ${missingFriendly.join('; ')}` : ''}${
                forbiddenFriendly.length ? ` | Idha avoid pannunga -> ${forbiddenFriendly.join('; ')}` : ''
              }`
            : `Structure tip: ${missingFriendly.length ? `Make sure your code includes: ${missingFriendly.join('; ')}` : ''}${
                forbiddenFriendly.length ? ` | Avoid: ${forbiddenFriendly.join('; ')}` : ''
              }`;
          setCodeError(msg);
          onErrorChange?.(msg);
          setRuntimeStatus('ready');
          onRecordMastery(0, false, passMark);
          return;
        }
      }

      const res = await pyodideClient.runTests(code, codeChallenge.visibleTests, codeChallenge.hiddenTests);
      setTestResults(res);
      setRuntimeStatus('ready');

      const isPass = res.score >= passMark;
      onRecordMastery(1, isPass, passMark);
    } catch (err: unknown) {
      setRuntimeStatus('ready');
      const e = err as Error & { rawTraceback?: string };
      const tb = e.rawTraceback || e.message || String(err);
      setCodeError(tb);
      onErrorChange?.(tb);
    }
  }, [code, codeChallenge, passMark, onRecordMastery, onAttempt, onErrorChange, language]);

  return (
    <div className="space-y-5 max-w-3xl mx-auto font-ui">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-code text-led-cyan uppercase tracking-wider font-bold">
          <ShieldCheck className="w-4 h-4 text-led-emerald" />
          <span>Step 7: Mastery Gate (Zero-Scaffold)</span>
        </div>

        <span className="text-[11px] font-code px-2 py-0.5 rounded bg-surface-panel-alt border border-surface-border text-led-emerald">
          Pass Mark: {Math.round(passMark * 100)}%
        </span>
      </div>

      {/* CODE CHALLENGE VARIANT */}
      {codeChallenge ? (
        <div className="space-y-4">
          <Card className="bg-surface-panel-alt border-surface-border">
            <div className="flex items-center gap-2 text-xs font-code text-led-emerald font-bold mb-1">
              <Code2 className="w-4 h-4" />
              <span>Production Code Challenge</span>
            </div>
            <p className="text-xs text-text-primary leading-relaxed font-ui font-medium">
              {t(codeChallenge.prompt)}
            </p>
            <p className="text-[11px] text-led-amber leading-relaxed font-ui mt-1.5 pt-1.5 border-t border-surface-border/50">
              💡 {language === 'ta' ? 'Quick Reminder:' : 'Mental Model Tip:'} {t(node.concept.tanglishCard)}
            </p>
          </Card>

          <div className="border border-surface-border rounded-xl overflow-hidden bg-surface-desktop">
            <EditorToolbar
              onRun={handleRunVisibleCode}
              onSubmit={handleSubmitCiCode}
              onReset={() => setCode(codeChallenge.starter)}
              isRunning={runtimeStatus === 'running'}
              status={runtimeStatus}
            />
            <CodeEditor
              value={code}
              onChange={(val) => {
                setCode(val);
                onCodeChange?.(val);
              }}
              onRun={handleRunVisibleCode}
              minHeight="220px"
            />
          </div>

          {/* Test Outcomes */}
          {testResults && (
            <TestResultsPanel
              visibleTests={testResults.visibleTests}
              hiddenTests={testResults.hiddenTests}
              allPassed={testResults.allPassed}
              score={testResults.score}
            />
          )}

          {/* Diagnostic Error */}
          {codeError && <TracebackDemystifier rawTraceback={codeError} />}

          {/* Zero-Shame Recovery when code tests didn't pass yet */}
          {testResults && testResults.score < passMark && !codeError && (
            <NotYetRecovery
              altExplanation={node.notYet.altExplanation}
              customFeedback={{
                en: 'Some test cases are not passing yet. Read the expected output above, adjust your code, and try again!',
                ta: 'Konjam test cases innum pass aagala. Mela irukra expected output paarthu code-a adjust panni thirumba try pannunga!',
              }}
              onTryAgain={() => setTestResults(null)}
            />
          )}

          {/* Pass Gate */}
          {testResults && testResults.score >= passMark && (
            <div className="bg-led-emerald/10 border border-led-emerald/50 rounded-2xl p-4 flex items-center justify-between gap-4 animate-in fade-in duration-fast">
              <div className="space-y-1">
                <div className="text-xs font-bold text-led-emerald font-ui flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Mastery Gate Cleared! (CI Score: {Math.round(testResults.score * 100)}%)</span>
                </div>
                <p className="text-xs text-text-secondary font-ui">
                  All visible and hidden CI test suites completed cleanly.
                </p>
              </div>

              <Button
                variant="primary"
                size="md"
                icon={<ArrowRight className="w-4 h-4" />}
                onClick={onContinue}
              >
                Complete Mission
              </Button>
            </div>
          )}
        </div>
      ) : (
        /* MULTIPLE-CHOICE CHALLENGE VARIANT */
        <div className="space-y-4">
          <Card className="bg-surface-panel-alt border-surface-border">
            <p className="text-xs text-text-primary leading-relaxed font-ui font-medium">
              {t(challenge.prompt)}
            </p>
          </Card>

          {/* Code Snippet */}
          {challenge.snippet && (
            <Card className="bg-surface-desktop border-surface-border font-code text-xs p-4">
              <pre className="text-text-primary overflow-x-auto leading-relaxed">
                {challenge.snippet}
              </pre>
            </Card>
          )}

          {/* Options */}
          <div className="space-y-2.5">
            {challenge.options.map((opt, idx) => {
              const isSelected = selectedChoice === idx;
              const isAnswer = idx === challenge.answer;

              let optionStyle =
                'bg-surface-panel-alt border-surface-border text-text-primary hover:border-led-cyan hover:bg-surface-panel-hover';

              if (hasSubmitted) {
                if (isSelected) {
                  optionStyle = isMcqCorrect
                    ? 'bg-led-emerald/15 border-led-emerald text-led-emerald font-bold'
                    : 'bg-led-amber/15 border-led-amber text-led-amber font-bold';
                } else if (isAnswer && !isMcqCorrect) {
                  optionStyle = 'bg-surface-panel-alt border-surface-border text-text-muted opacity-60';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={hasSubmitted && isMcqCorrect}
                  onClick={() => handleSelectOption(idx)}
                  className={`
                    w-full p-3.5 rounded-xl border text-left font-ui text-xs transition-all select-none
                    ${optionStyle}
                  `}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span>{t(opt)}</span>
                    {hasSubmitted && isSelected && isMcqCorrect && (
                      <CheckCircle2 className="w-4 h-4 text-led-emerald shrink-0" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Evaluation Feedback */}
          {hasSubmitted && (
            <div className="pt-2">
              {isMcqCorrect ? (
                <div className="bg-led-emerald/10 border border-led-emerald/50 rounded-2xl p-4 flex items-center justify-between gap-4 animate-in fade-in duration-fast">
                  <div className="space-y-1">
                    <div className="text-xs font-bold text-led-emerald font-ui flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Mastery Gate Cleared! (Score ≥ 85%)</span>
                    </div>
                    <p className="text-xs text-text-secondary font-ui">
                      {t(challenge.explanation)}
                    </p>
                  </div>

                  <Button
                    variant="primary"
                    size="md"
                    icon={<ArrowRight className="w-4 h-4" />}
                    onClick={onContinue}
                  >
                    Complete Mission
                  </Button>
                </div>
              ) : (
                <NotYetRecovery
                  altExplanation={node.notYet.altExplanation}
                  customFeedback={{
                    en: "That option didn't pass the mastery gate. Re-read the scenario carefully and try again.",
                    ta: 'Andha option mastery gate pass aagala. Scenario-a innoru thadava gavanama padinga.',
                  }}
                  onTryAgain={handleTryAgain}
                />
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
