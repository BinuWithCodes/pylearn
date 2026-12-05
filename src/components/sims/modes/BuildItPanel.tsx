import { useState } from 'react';
import { Hammer, CheckCircle2, AlertTriangle, Play } from 'lucide-react';
import { Button } from '../../ui';
import { useLanguage } from '../../../i18n';
import type { BuildChallenge } from '../../../content/sim-types';
import { pyodideClient } from '../../../runtime/pyodide-client';
import { CodeEditor } from '../../editor/CodeEditor';
import { TracebackDemystifier } from '../../diagnostics/TracebackDemystifier';

interface BuildItPanelProps {
  challenge: BuildChallenge;
  currentCode: string;
  onCodeChange: (newCode: string) => void;
  onSuccess?: () => void;
}

export function BuildItPanel({
  challenge,
  currentCode,
  onCodeChange,
  onSuccess,
}: BuildItPanelProps) {
  const { t } = useLanguage();
  const [isChecking, setIsChecking] = useState(false);
  const [passed, setPassed] = useState<boolean | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [traceback, setTraceback] = useState<string | null>(null);

  const handleCheckGoal = async () => {
    setIsChecking(true);
    setPassed(null);
    setErrorMsg(null);
    setTraceback(null);

    try {
      // Execute user code followed by the verification assertion
      const testCode = `assert (${challenge.targetStateCheck}), "Target state condition failed"`;
      const res = await pyodideClient.runTests(currentCode, testCode);

      if (res.allPassed) {
        setPassed(true);
        if (onSuccess) onSuccess();
      } else {
        setPassed(false);
        if (res.stderr) {
          setTraceback(res.stderr);
        }
        const failDetail = res.visibleTests?.find((t) => !t.passed)?.message;
        setErrorMsg(
          failDetail
            ? `Not yet: ${failDetail}`
            : 'Not yet: The runtime state does not match the target goal.'
        );
      }
    } catch (e: unknown) {
      setPassed(false);
      const msg = (e as Error).message || 'Code raised an error during state verification.';
      setErrorMsg(msg);
      setTraceback(msg);
    } finally {
      setIsChecking(false);
    }
  };

  return (
    <div className="p-3.5 bg-surface-panel-alt rounded-xl border border-surface-border space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-code text-led-cyan uppercase font-semibold">
          <Hammer className="w-3.5 h-3.5" />
          <span>Build It: Reach Target Goal</span>
        </div>
        <span className="text-[10px] font-code text-text-muted">
          Python State Verifier
        </span>
      </div>

      <div className="p-3 rounded-lg bg-surface-desktop border border-surface-border space-y-1">
        <span className="text-[10px] uppercase font-code text-text-muted">Goal</span>
        <p className="text-xs text-text-primary leading-relaxed font-medium">
          {t(challenge.goal)}
        </p>
      </div>

      {/* Live CodeMirror 6 Editor */}
      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <span className="text-[10px] uppercase font-code text-text-muted">Edit Code</span>
          <button
            type="button"
            onClick={() => onCodeChange(challenge.starterCode)}
            className="text-[10px] font-code text-text-muted hover:text-text-primary"
          >
            Reset Starter
          </button>
        </div>
        <CodeEditor
          value={currentCode}
          onChange={onCodeChange}
          onRun={handleCheckGoal}
          minHeight="155px"
        />
      </div>

      {/* Outcome Banner */}
      {passed === true && (
        <div className="p-2.5 rounded-lg bg-led-emerald/10 border border-led-emerald/40 flex items-center gap-2 text-xs text-led-emerald">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{t(challenge.successMessage)}</span>
        </div>
      )}

      {passed === false && errorMsg && (
        <div className="p-2.5 rounded-lg bg-led-amber/10 border border-led-amber/40 flex items-center gap-2 text-xs text-text-primary">
          <AlertTriangle className="w-4 h-4 text-led-amber shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {traceback && <TracebackDemystifier rawTraceback={traceback} />}

      <div className="flex justify-end pt-1">
        <Button
          variant="primary"
          size="sm"
          onClick={handleCheckGoal}
          disabled={isChecking}
          className="text-xs font-code gap-1.5"
        >
          <Play className="w-3.5 h-3.5" />
          <span>{isChecking ? 'Verifying...' : 'Check Goal State'}</span>
        </Button>
      </div>
    </div>
  );
}
