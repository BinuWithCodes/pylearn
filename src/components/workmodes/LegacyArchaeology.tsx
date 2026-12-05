import { useState } from 'react';
import { History, Play, CheckCircle2, AlertTriangle, ShieldCheck, RotateCcw } from 'lucide-react';
import { Button } from '../ui';
import { useLanguage } from '../../i18n';
import { ARCHAEOLOGY_MISSIONS, type ArchaeologyMissionDef } from '../../content/crises/archaeology';
import { pyodideClient } from '../../runtime/pyodide-client';
import { CodeEditor } from '../editor/CodeEditor';
import { TracebackDemystifier } from '../diagnostics/TracebackDemystifier';

interface LegacyArchaeologyProps {
  onRefactorMastered?: (missionId: string) => void;
}

export function LegacyArchaeology({ onRefactorMastered }: LegacyArchaeologyProps) {
  const { t } = useLanguage();
  const [selectedId, setSelectedId] = useState(ARCHAEOLOGY_MISSIONS[0].id);
  const active: ArchaeologyMissionDef =
    ARCHAEOLOGY_MISSIONS.find((m) => m.id === selectedId) ?? ARCHAEOLOGY_MISSIONS[0];

  const [code, setCode] = useState(active.legacyCode);
  const [characterized, setCharacterized] = useState(false);
  const [refactored, setRefactored] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [traceback, setTraceback] = useState<string | null>(null);

  const selectMission = (mission: ArchaeologyMissionDef) => {
    setSelectedId(mission.id);
    setCode(mission.legacyCode);
    setCharacterized(false);
    setRefactored(false);
    setStatusMsg(null);
    setTraceback(null);
  };

  const handleRunCharacterization = async () => {
    setIsRunning(true);
    setTraceback(null);
    setStatusMsg(null);
    try {
      const res = await pyodideClient.runTests(code, active.characterizationTests);
      if (res.allPassed) {
        setCharacterized(true);
        setStatusMsg(
          'Step 1 Complete: Characterization suite locked current behavior! Now refactor cleanly without breaking any assertions.'
        );
      } else {
        setStatusMsg('Not yet: Behavior diverged from the baseline characterization suite.');
        if (res.stderr) setTraceback(res.stderr);
      }
    } catch (e: unknown) {
      const msg = (e as Error).message;
      setTraceback(msg);
      setStatusMsg(`Not yet: ${msg}`);
    } finally {
      setIsRunning(false);
    }
  };

  const handleVerifyRefactor = async () => {
    setIsRunning(true);
    setTraceback(null);
    setStatusMsg(null);

    for (const rule of active.refactorRules.forbiddenPatterns) {
      if (code.includes(rule.pattern)) {
        setIsRunning(false);
        setStatusMsg(`Not yet: ${t(rule.reason)}`);
        return;
      }
    }

    try {
      const astRes = await pyodideClient.checkAst(code, active.refactorRules.requiredAstNodes, []);
      if (!astRes.valid) {
        setIsRunning(false);
        setStatusMsg(`Not yet: ${astRes.error ?? 'Ensure required Python functions/loops remain intact.'}`);
        return;
      }

      const testRes = await pyodideClient.runTests(
        code,
        active.characterizationTests,
        active.refactorHiddenTests
      );

      if (testRes.allPassed) {
        setRefactored(true);
        setStatusMsg(
          'REFACTOR VERIFIED! Zero behavior regressions, legacy smells eliminated, and evidence logged.'
        );
        onRefactorMastered?.(active.id);
      } else {
        const failMsg =
          [...(testRes.visibleTests || []), ...(testRes.hiddenTests || [])].find((x) => !x.passed)
            ?.message || 'Characterization or edge-case assertion did not pass yet.';
        setStatusMsg(`Not yet: ${failMsg}`);
        if (testRes.stderr) setTraceback(testRes.stderr);
      }
    } catch (e: unknown) {
      const msg = (e as Error).message;
      setTraceback(msg);
      setStatusMsg(`Not yet: ${msg}`);
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="p-4 bg-surface-panel-alt rounded-2xl border border-surface-border space-y-4 max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-surface-border">
        <div className="flex items-center gap-2">
          <History className="w-5 h-5 text-led-cyan" />
          <div>
            <h2 className="text-sm font-bold text-text-primary">
              Legacy Code Archaeology — Characterize Before Refactor
            </h2>
            <p className="text-xs text-text-secondary">
              Real SDE-2 discipline: pin messy legacy behavior with tests before cleaning the code
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {ARCHAEOLOGY_MISSIONS.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => selectMission(m)}
              className={`px-2.5 py-1 rounded-lg border text-xs font-code transition-colors ${
                m.id === active.id
                  ? 'bg-led-cyan/15 border-led-cyan text-led-cyan font-bold'
                  : 'bg-surface-desktop border-surface-border text-text-secondary hover:text-text-primary'
              }`}
            >
              [{m.phaseId}] {m.fileName}
            </button>
          ))}
        </div>
      </div>

      {/* Brief */}
      <div className="p-3.5 rounded-xl bg-surface-desktop border border-surface-border space-y-1.5">
        <div className="text-xs font-code font-bold text-text-primary">{t(active.title)}</div>
        <p className="text-xs text-text-secondary leading-relaxed">{t(active.contextBrief)}</p>
      </div>

      {/* 2-Step Workflow Indicator */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div
          className={`p-3 rounded-xl border text-xs font-code ${
            characterized
              ? 'bg-led-emerald/10 border-led-emerald/40 text-led-emerald'
              : 'bg-surface-desktop border-led-cyan/40 text-text-primary'
          }`}
        >
          <div className="font-bold">1. Pin Characterization Baseline</div>
          <div className="text-[11px] text-text-secondary mt-0.5">
            Run characterization tests against the untouched legacy code first.
          </div>
        </div>

        <div
          className={`p-3 rounded-xl border text-xs font-code ${
            refactored
              ? 'bg-led-emerald/10 border-led-emerald/40 text-led-emerald'
              : characterized
              ? 'bg-surface-desktop border-led-amber/50 text-text-primary'
              : 'bg-surface-desktop border-surface-border text-text-muted opacity-70'
          }`}
        >
          <div className="font-bold">2. Safe Refactor + Remove Smells</div>
          <div className="text-[11px] text-text-secondary mt-0.5">
            Eliminate globals/antipatterns while keeping every assertion green.
          </div>
        </div>
      </div>

      {/* Editor */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs font-code text-text-muted">
          <span>{active.fileName}</span>
          <button
            type="button"
            onClick={() => selectMission(active)}
            className="inline-flex items-center gap-1 hover:text-text-primary"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset Legacy File</span>
          </button>
        </div>
        <CodeEditor value={code} onChange={setCode} minHeight="200px" />
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-2.5">
        <Button
          variant="secondary"
          size="md"
          disabled={isRunning}
          icon={<Play className="w-4 h-4" />}
          onClick={handleRunCharacterization}
        >
          1. Run Characterization Tests
        </Button>

        <Button
          variant="primary"
          size="md"
          disabled={isRunning || !characterized}
          icon={<ShieldCheck className="w-4 h-4" />}
          onClick={handleVerifyRefactor}
        >
          2. Verify Safe Refactor
        </Button>
      </div>

      {statusMsg && (
        <div
          className={`p-3 rounded-xl border text-xs font-code flex items-start gap-2 ${
            refactored
              ? 'bg-led-emerald/10 border-led-emerald/40 text-led-emerald'
              : characterized && statusMsg.startsWith('Step 1')
              ? 'bg-led-cyan/10 border-led-cyan/40 text-led-cyan'
              : 'bg-led-amber/10 border-led-amber/40 text-text-primary'
          }`}
        >
          {refactored ? (
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
          ) : (
            <AlertTriangle className="w-4 h-4 text-led-amber shrink-0 mt-0.5" />
          )}
          <span>{statusMsg}</span>
        </div>
      )}

      {refactored && (
        <div className="p-3 rounded-xl bg-surface-desktop border border-led-emerald/30 space-y-1.5">
          <div className="text-[10px] font-code uppercase text-led-emerald font-bold">
            Staff Engineer Reference Clean Refactor
          </div>
          <pre className="text-[11px] font-code text-text-primary overflow-x-auto whitespace-pre-wrap">
            {active.cleanReferenceCode}
          </pre>
        </div>
      )}

      {traceback && <TracebackDemystifier rawTraceback={traceback} />}
    </div>
  );
}
