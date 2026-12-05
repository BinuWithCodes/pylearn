import { useState } from 'react';
import { Play, ChevronLeft, ChevronRight, Code2, Sparkles, Terminal } from 'lucide-react';
import { Button } from '../ui';
import { useLanguage } from '../../i18n';
import type { BilingualString } from '../../i18n/types';
import { pyodideClient } from '../../runtime/pyodide-client';
import { CodeEditor } from '../editor/CodeEditor';
import { TracebackDemystifier } from '../diagnostics/TracebackDemystifier';

export interface CodeTheaterStep {
  line: number;
  explanation: BilingualString;
  stateCallout?: string;
}

interface CodeTheaterProps {
  title: BilingualString;
  code: string;
  steps: CodeTheaterStep[];
  onTinkerHijack?: (code: string) => void;
}

export function CodeTheater({
  title,
  code,
  steps,
  onTinkerHijack,
}: CodeTheaterProps) {
  const { t } = useLanguage();
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [isTinkering, setIsTinkering] = useState(false);
  const [tinkerCode, setTinkerCode] = useState(code);
  const [tinkerOutput, setTinkerOutput] = useState<string | null>(null);
  const [tinkerError, setTinkerError] = useState<string | null>(null);
  const [isExecuting, setIsExecuting] = useState(false);

  const currentStep = steps[currentStepIdx] || steps[0];
  const activeLine = currentStep?.line ?? 1;
  const codeLines = (isTinkering ? tinkerCode : code).split('\n');

  const handleRunTinker = async () => {
    setIsExecuting(true);
    setTinkerOutput(null);
    setTinkerError(null);
    try {
      const res = await pyodideClient.runCode(tinkerCode);
      setTinkerOutput(res.stdout || '(Executed cleanly with no output)');
    } catch (e: unknown) {
      const err = e as Error & { rawTraceback?: string };
      setTinkerError(err.rawTraceback || err.message);
    } finally {
      setIsExecuting(false);
    }
  };

  return (
    <div className="p-4 bg-surface-panel-alt rounded-xl border border-surface-border space-y-4">
      {/* Header Bar */}
      <div className="flex items-center justify-between pb-2 border-b border-surface-border">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-led-cyan" />
          <h3 className="text-sm font-semibold text-text-primary">
            {t(title)} • Code Theater
          </h3>
        </div>

        <Button
          variant={isTinkering ? 'primary' : 'secondary'}
          size="sm"
          onClick={() => {
            const next = !isTinkering;
            setIsTinkering(next);
            if (next && onTinkerHijack) {
              onTinkerHijack(tinkerCode);
            }
          }}
          className="text-xs font-code gap-1.5"
        >
          <Code2 className="w-3.5 h-3.5" />
          <span>{isTinkering ? 'Exit Tinker Mode' : 'Hijack & Tinker'}</span>
        </Button>
      </div>

      {/* Main Code & Explanation View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Column (7 cols): Code Editor / Display */}
        <div className="lg:col-span-7 bg-surface-desktop border border-surface-border rounded-xl p-3 font-code text-xs space-y-2">
          <div className="flex items-center justify-between text-[10px] text-text-muted uppercase">
            <span>{isTinkering ? 'Live Editable Pyodide Code' : 'Narrated Walkthrough'}</span>
            {!isTinkering && <span className="text-led-cyan">Line {activeLine}</span>}
          </div>

          {isTinkering ? (
            <CodeEditor
              value={tinkerCode}
              onChange={setTinkerCode}
              onRun={handleRunTinker}
              minHeight="160px"
            />
          ) : (
            <div className="space-y-0.5 overflow-x-auto select-none py-1">
              {codeLines.map((line, idx) => {
                const lineNum = idx + 1;
                const isHighlight = lineNum === activeLine;

                return (
                  <div
                    key={idx}
                    className={`flex items-center gap-3 px-2 py-0.5 rounded transition-colors ${
                      isHighlight
                        ? 'bg-led-cyan/15 border-l-2 border-led-cyan text-text-primary font-semibold'
                        : 'text-text-secondary'
                    }`}
                  >
                    <span className="text-[10px] text-text-muted w-5 text-right select-none">
                      {lineNum}
                    </span>
                    <pre className="font-code text-xs">{line || ' '}</pre>
                  </div>
                );
              })}
            </div>
          )}

          {isTinkering && (
            <div className="flex justify-end pt-1">
              <Button
                variant="primary"
                size="sm"
                onClick={handleRunTinker}
                disabled={isExecuting}
                className="text-xs font-code gap-1.5"
              >
                <Play className="w-3.5 h-3.5" />
                <span>{isExecuting ? 'Running in Pyodide...' : 'Run Code'}</span>
              </Button>
            </div>
          )}
        </div>

        {/* Right Column (5 cols): Narration & State Callout */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-3">
          <div className="p-3.5 bg-surface-desktop rounded-xl border border-surface-border space-y-2">
            <span className="text-[10px] font-code text-led-cyan uppercase font-bold">
              Step {currentStepIdx + 1} of {steps.length} • Narration
            </span>
            <p className="text-xs text-text-primary leading-relaxed">
              {t(currentStep.explanation)}
            </p>

            {currentStep.stateCallout && (
              <div className="mt-2 p-2 rounded bg-surface-panel border border-led-emerald/30 text-xs font-code text-led-emerald">
                {currentStep.stateCallout}
              </div>
            )}
          </div>

          {/* Tinker Console Output & Diagnostics */}
          {tinkerError && <TracebackDemystifier rawTraceback={tinkerError} />}
          {tinkerOutput && (
            <div className="p-3 bg-surface-desktop rounded-xl border border-surface-border space-y-1 font-code text-xs">
              <div className="flex items-center gap-1.5 text-text-muted text-[10px] uppercase">
                <Terminal className="w-3 h-3 text-led-emerald" />
                <span>Pyodide Output</span>
              </div>
              <pre className="text-led-emerald overflow-x-auto whitespace-pre-wrap max-h-24">
                {tinkerOutput}
              </pre>
            </div>
          )}

          {/* Stepping controls */}
          {!isTinkering && (
            <div className="flex items-center justify-between pt-1">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setCurrentStepIdx((idx) => Math.max(0, idx - 1))}
                disabled={currentStepIdx === 0}
                className="px-2 h-7 text-xs font-code gap-1"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </Button>

              <span className="text-xs font-code text-text-muted">
                Line {activeLine}
              </span>

              <Button
                variant="secondary"
                size="sm"
                onClick={() => setCurrentStepIdx((idx) => Math.min(steps.length - 1, idx + 1))}
                disabled={currentStepIdx >= steps.length - 1}
                className="px-2 h-7 text-xs font-code gap-1"
              >
                <span>Next</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
