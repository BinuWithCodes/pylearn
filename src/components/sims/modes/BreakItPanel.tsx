import { useState } from 'react';
import { Bug, CheckCircle2, RotateCcw, ShieldCheck, AlertTriangle, Loader2 } from 'lucide-react';
import { Button } from '../../ui';
import { useLanguage } from '../../../i18n';
import type { BreakChallenge } from '../../../content/sim-types';
import { CodeEditor } from '../../editor/CodeEditor';
import { TracebackDemystifier } from '../../diagnostics/TracebackDemystifier';
import { pyodideClient } from '../../../runtime/pyodide-client';

interface BreakItPanelProps {
  challenge: BreakChallenge;
  currentCode: string;
  onCodeChange: (newCode: string) => void;
  onResetBug: (buggyCode: string) => void;
  onSuccess?: () => void;
}

export function BreakItPanel({
  challenge,
  currentCode,
  onCodeChange,
  onResetBug,
  onSuccess,
}: BreakItPanelProps) {
  const { t } = useLanguage();
  const [isFixed, setIsFixed] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [traceback, setTraceback] = useState<string | null>(null);

  const handleVerifyFix = async () => {
    if (currentCode.trim() === challenge.buggyCode.trim()) {
      setIsFixed(false);
      setTraceback(null);
      setFeedback(
        `Not yet: inspect line ${challenge.defectLine} and edit the Python code directly before verifying.`
      );
      return;
    }

    setIsChecking(true);
    setFeedback(null);
    setTraceback(null);

    try {
      // Run both the learner's repair and the reference fix in isolated namespaces to compare final behavior
      const comparisonScript = `
import json, io, contextlib

def _run_ns(src):
    buf = io.StringIO()
    ns = {}
    with contextlib.redirect_stdout(buf):
        exec(compile(src, '<break_check>', 'exec'), ns)
    clean_vars = {
        k: repr(v)
        for k, v in ns.items()
        if not k.startswith('__') and not callable(v)
    }
    return buf.getvalue().strip(), clean_vars

_user_out, _user_vars = _run_ns(${JSON.stringify(currentCode)})
_ref_out, _ref_vars = _run_ns(${JSON.stringify(challenge.fixedCode)})
_matched = (_user_out == _ref_out) and (_user_vars == _ref_vars)
print("__BREAK_VERIFY__:" + json.dumps({"matched": _matched, "user_out": _user_out, "ref_out": _ref_out}))
`;
      const res = await pyodideClient.runCode(comparisonScript, 3000);
      if (res.stderr) {
        setIsFixed(false);
        setTraceback(res.stderr);
        setFeedback('Not yet: your Python edit raised an exception. Inspect the Traceback De-mystifier below.');
        return;
      }

      const line = res.stdout.split('\n').find((l) => l.startsWith('__BREAK_VERIFY__:'));
      if (!line) {
        setIsFixed(false);
        setFeedback('Not yet: could not compare execution state.');
        return;
      }
      const parsed = JSON.parse(line.replace('__BREAK_VERIFY__:', '')) as {
        matched: boolean;
        user_out: string;
        ref_out: string;
      };
      if (parsed.matched) {
        setIsFixed(true);
        setFeedback('Defect resolved! Your code matches expected runtime state and output.');
        if (onSuccess) onSuccess();
      } else {
        setIsFixed(false);
        setFeedback(
          `Not yet: output (${parsed.user_out || 'no stdout'}) still differs from expected safe behavior (${parsed.ref_out || 'clean state'}).`
        );
      }
    } catch (e: unknown) {
      setIsFixed(false);
      setTraceback((e as Error).message);
    } finally {
      setIsChecking(false);
    }
  };

  const handleReset = () => {
    setIsFixed(false);
    setFeedback(null);
    setTraceback(null);
    onResetBug(challenge.buggyCode);
  };

  return (
    <div className="p-3.5 bg-surface-panel-alt rounded-xl border border-surface-border space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-code text-led-amber uppercase font-semibold">
          <Bug className="w-3.5 h-3.5" />
          <span>Break It: Debug Defect in Kadai</span>
        </div>
        <span className="text-[10px] font-code text-text-muted">
          Inspect Line {challenge.defectLine}
        </span>
      </div>

      <div className="p-3 rounded-lg bg-surface-desktop border border-surface-border text-xs text-text-secondary leading-relaxed space-y-1">
        <span className="text-[10px] font-code uppercase text-led-amber font-bold">
          Bug Symptom
        </span>
        <p className="text-text-primary font-medium">
          {t(challenge.defectExplanation)}
        </p>
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[10px] font-code text-text-muted">
          <span className="uppercase">Edit Broken Python Below (No Auto-Spoiler)</span>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 hover:text-text-primary"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reload Bug</span>
          </button>
        </div>

        <CodeEditor
          value={currentCode}
          onChange={(val) => {
            setIsFixed(false);
            onCodeChange(val);
          }}
          onRun={handleVerifyFix}
          minHeight="155px"
        />
      </div>

      {feedback && (
        <div
          className={`p-2.5 rounded-lg border text-xs font-code flex items-start gap-2 ${
            isFixed
              ? 'bg-led-emerald/10 border-led-emerald/40 text-led-emerald'
              : 'bg-led-amber/10 border-led-amber/40 text-text-primary'
          }`}
        >
          {isFixed ? (
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
          ) : (
            <AlertTriangle className="w-4 h-4 text-led-amber shrink-0 mt-0.5" />
          )}
          <span>{feedback}</span>
        </div>
      )}

      {traceback && <TracebackDemystifier rawTraceback={traceback} />}

      <div className="flex items-center justify-end pt-1">
        <Button
          variant={isFixed ? 'secondary' : 'primary'}
          size="sm"
          onClick={handleVerifyFix}
          disabled={isChecking}
          className="text-xs font-code gap-1.5"
        >
          {isChecking ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <ShieldCheck className="w-3.5 h-3.5" />
          )}
          <span>{isChecking ? 'Verifying in Pyodide...' : isFixed ? 'Verified Clean' : 'Verify Fix in Python'}</span>
        </Button>
      </div>
    </div>
  );
}
