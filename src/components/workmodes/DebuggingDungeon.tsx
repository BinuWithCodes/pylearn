import { useState } from 'react';
import { Bug, Play, CheckCircle2, RotateCcw, AlertTriangle } from 'lucide-react';
import { Button } from '../ui';
import { useLanguage } from '../../i18n';
import type { DebuggingDungeonDef } from '../../content/crises/dungeons';
import { pyodideClient } from '../../runtime/pyodide-client';
import { CodeEditor } from '../editor/CodeEditor';
import { TracebackDemystifier } from '../diagnostics/TracebackDemystifier';

interface DebuggingDungeonProps {
  dungeon: DebuggingDungeonDef;
  onResolved?: () => void;
}

export function DebuggingDungeon({ dungeon, onResolved }: DebuggingDungeonProps) {
  const { t } = useLanguage();
  const [code, setCode] = useState(dungeon.brokenCode);
  const [isVerifying, setIsVerifying] = useState(false);
  const [output, setOutput] = useState<string | null>(null);
  const [traceback, setTraceback] = useState<string | null>(null);
  const [isPassed, setIsPassed] = useState(false);

  const handleRunVerify = async () => {
    setIsVerifying(true);
    setOutput(null);
    setTraceback(null);

    try {
      const res = await pyodideClient.runTests(code, dungeon.verificationCode);
      if (res.allPassed) {
        setIsPassed(true);
        setOutput('PASS: Regression tests cleared! Original state protected.');
        if (onResolved) onResolved();
      } else {
        setIsPassed(false);
        if (res.stderr) setTraceback(res.stderr);
        const err = res.visibleTests?.find((t) => !t.passed)?.message || 'Assertion failed';
        setOutput(`Not yet: ${err}`);
      }
    } catch (e: unknown) {
      setIsPassed(false);
      const msg = (e as Error).message;
      setTraceback(msg);
      setOutput(`Not yet: ${msg}`);
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="p-4 bg-surface-panel-alt rounded-2xl border border-surface-border space-y-4 max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between pb-2 border-b border-surface-border">
        <div className="flex items-center gap-2">
          <Bug className="w-5 h-5 text-led-amber" />
          <h3 className="text-sm font-bold text-text-primary">
            {t(dungeon.title)} • Debugging Dungeon
          </h3>
        </div>
        <span className="text-[10px] font-code text-text-muted">
          Root Cause Investigation
        </span>
      </div>

      {/* Symptom Report */}
      <div className="p-3 rounded-xl bg-surface-desktop border border-surface-border space-y-1">
        <span className="text-[10px] uppercase font-code text-led-amber font-bold">
          Symptom Log
        </span>
        <p className="text-xs text-text-primary leading-relaxed font-ui">
          {t(dungeon.symptomReport)}
        </p>
      </div>

      {/* Code Editor */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs font-code text-text-muted">
          <span>Inspect &amp; Repair Code</span>
          <button
            type="button"
            onClick={() => {
              setCode(dungeon.brokenCode);
              setOutput(null);
              setTraceback(null);
              setIsPassed(false);
            }}
            className="hover:text-text-primary flex items-center gap-1 text-[11px]"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset Buggy Code</span>
          </button>
        </div>

        <CodeEditor
          value={code}
          onChange={setCode}
          onRun={handleRunVerify}
          minHeight="165px"
        />
      </div>

      {/* Output Console */}
      {output && (
        <div
          className={`p-3 rounded-xl border text-xs font-code flex items-center gap-2 ${
            isPassed
              ? 'bg-led-emerald/10 border-led-emerald/40 text-led-emerald'
              : 'bg-led-amber/10 border-led-amber/40 text-text-primary'
          }`}
        >
          {isPassed ? (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          ) : (
            <AlertTriangle className="w-4 h-4 text-led-amber shrink-0" />
          )}
          <span>{output}</span>
        </div>
      )}

      {traceback && <TracebackDemystifier rawTraceback={traceback} />}

      {/* Action Footer */}
      <div className="flex justify-end pt-1">
        <Button
          variant="primary"
          size="sm"
          onClick={handleRunVerify}
          disabled={isVerifying}
          className="text-xs font-code gap-1.5"
        >
          <Play className="w-3.5 h-3.5" />
          <span>{isVerifying ? 'Running regression suite...' : 'Verify Fix'}</span>
        </Button>
      </div>
    </div>
  );
}
