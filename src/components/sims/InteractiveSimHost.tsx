import { useState, useEffect, useCallback, useTransition } from 'react';
import { SimModeBar } from './modes/SimModeBar';
import { PredictModal } from './modes/PredictModal';
import { PokeControls } from './modes/PokeControls';
import { BreakItPanel } from './modes/BreakItPanel';
import { BuildItPanel } from './modes/BuildItPanel';
import { CodeVisualizer } from './visualizer/CodeVisualizer';
import type { PySimDef, SimMode, PokeVariation } from '../../content/sim-types';
import type { TraceResult } from '../../runtime/sim-types';
import { pyodideClient } from '../../runtime/pyodide-client';
import { useLanguage } from '../../i18n';

interface InteractiveSimHostProps {
  simulation: PySimDef;
  onMasteryEarned?: () => void;
}

export function InteractiveSimHost({
  simulation,
  onMasteryEarned,
}: InteractiveSimHostProps) {
  const { t } = useLanguage();
  const [, startTransition] = useTransition();
  const [activeMode, setActiveMode] = useState<SimMode>(simulation.initialMode);
  const [code, setCode] = useState(simulation.code);
  const [traceResult, setTraceResult] = useState<TraceResult | null>(null);
  const [isTracing, setIsTracing] = useState(false);
  const [activeVariationId, setActiveVariationId] = useState<string>(
    simulation.poke?.variations[0]?.id || ''
  );

  // Active predict challenge pausing
  const [activePredictIndex, setActivePredictIndex] = useState<number | null>(null);
  const [pausedForPredict, setPausedForPredict] = useState(false);

  // Run trace on current code
  const runTrace = useCallback(async (codeToTrace: string) => {
    setIsTracing(true);
    try {
      const res = await pyodideClient.traceCode(codeToTrace, simulation.maxTraceSteps || 1000);
      setTraceResult(res);
    } catch (e) {
      console.error('Simulation trace failed:', e);
    } finally {
      setIsTracing(false);
    }
  }, [simulation.maxTraceSteps]);

  // Initial trace & trace on code change
  useEffect(() => {
    let cancelled = false;
    const timer = setTimeout(() => {
      if (!cancelled) {
        void runTrace(code);
      }
    }, 0);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [code, runTrace]);

  // Mode change handler
  const handleSelectMode = (nextMode: SimMode) => {
    setActiveMode(nextMode);
    setPausedForPredict(false);

    if (nextMode === 'break' && simulation.breakIt) {
      setCode(simulation.breakIt.buggyCode);
    } else if (nextMode === 'build' && simulation.buildIt) {
      setCode(simulation.buildIt.starterCode);
    } else if (nextMode === 'poke' && simulation.poke?.variations[0]) {
      setCode(simulation.poke.variations[0].codeSnippet);
      setActiveVariationId(simulation.poke.variations[0].id);
    } else {
      setCode(simulation.code);
    }
  };

  // Step change watcher for Predict mode
  const handleStepChange = (step: number) => {
    if (activeMode !== 'predict' || !simulation.predict || simulation.predict.length === 0) {
      return;
    }

    const frame = traceResult?.frames[step];
    if (!frame) return;

    // Check if any predict challenge triggers at this line or step
    const matchIdx = simulation.predict.findIndex(
      (p) => p.atStepOrLine === frame.line || p.atStepOrLine === step
    );

    if (matchIdx !== -1 && !pausedForPredict) {
      setActivePredictIndex(matchIdx);
      setPausedForPredict(true);
    }
  };

  // Poke variation handler
  const handleSelectVariation = (v: PokeVariation) => {
    setActiveVariationId(v.id);
    setCode(v.codeSnippet);
  };

  // Available modes based on simulation definition
  const availableModes: SimMode[] = ['watch'];
  if (simulation.predict && simulation.predict.length > 0) availableModes.push('predict');
  if (simulation.poke && simulation.poke.variations.length > 0) availableModes.push('poke');
  if (simulation.breakIt) availableModes.push('break');
  if (simulation.buildIt) availableModes.push('build');

  return (
    <div className="space-y-4">
      {/* Simulation Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 bg-surface-panel-alt border border-surface-border rounded-xl">
        <div className="space-y-0.5">
          <h3 className="text-sm font-semibold text-text-primary">
            {t(simulation.title)}
          </h3>
          <p className="text-xs text-text-secondary">
            {t(simulation.subtitle)}
          </p>
        </div>

        <SimModeBar
          activeMode={activeMode}
          onSelectMode={handleSelectMode}
          availableModes={availableModes}
        />
      </div>

      {/* Mode-specific Top Panel */}
      {activeMode === 'poke' && simulation.poke && (
        <PokeControls
          variations={simulation.poke.variations}
          activeVariationId={activeVariationId}
          onSelectVariation={handleSelectVariation}
        />
      )}

      {activeMode === 'break' && simulation.breakIt && (
        <BreakItPanel
          challenge={simulation.breakIt}
          currentCode={code}
          onCodeChange={(newCode) => {
            startTransition(() => {
              setCode(newCode);
            });
          }}
          onResetBug={(buggy) => setCode(buggy)}
          onSuccess={onMasteryEarned}
        />
      )}

      {activeMode === 'build' && simulation.buildIt && (
        <BuildItPanel
          challenge={simulation.buildIt}
          currentCode={code}
          onCodeChange={(newCode) => {
            startTransition(() => {
              setCode(newCode);
            });
          }}
          onSuccess={onMasteryEarned}
        />
      )}

      {/* Predict Paused Modal Overlay */}
      {pausedForPredict && activePredictIndex !== null && simulation.predict && (
        <PredictModal
          challenge={simulation.predict[activePredictIndex]}
          onContinue={() => setPausedForPredict(false)}
        />
      )}

      {/* Core Step-Through Code Visualizer */}
      <CodeVisualizer
        code={code}
        traceResult={traceResult}
        isLoading={isTracing}
        onStepChange={handleStepChange}
      />
    </div>
  );
}
