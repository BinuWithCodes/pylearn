import { useState } from 'react';
import { Scale, CheckCircle2, AlertTriangle, Calculator, Send } from 'lucide-react';
import { Button } from '../ui';
import { useLanguage } from '../../i18n';
import { TRADEOFF_SCENARIOS, type TradeoffScenarioDef } from '../../content/crises/tradeoffs';
import { evaluateTradeoffDefense } from '../../engine/workmodes-evaluators';

interface TradeoffArenaProps {
  onRfcPublished?: (rfcId: string, chosenOption: 'A' | 'B', justification: string) => void;
}

export function TradeoffArena({ onRfcPublished }: TradeoffArenaProps) {
  const { t } = useLanguage();
  const [selectedId, setSelectedId] = useState(TRADEOFF_SCENARIOS[0].id);
  const active =
    TRADEOFF_SCENARIOS.find((s) => s.id === selectedId) ?? TRADEOFF_SCENARIOS[0];

  const [scaleVal, setScaleVal] = useState(active.sliderDefault);
  const [chosenOption, setChosenOption] = useState<'A' | 'B' | null>(null);
  const [justification, setJustification] = useState('');
  const [result, setResult] = useState<{ passed: boolean; message: string } | null>(null);

  const metrics = active.computeMetrics(scaleVal);

  const switchScenario = (s: TradeoffScenarioDef) => {
    setSelectedId(s.id);
    setScaleVal(s.sliderDefault);
    setChosenOption(null);
    setJustification('');
    setResult(null);
  };

  const handlePublish = () => {
    const evalRes = evaluateTradeoffDefense(active, chosenOption, justification);
    setResult(evalRes);
    if (evalRes.passed && chosenOption) {
      onRfcPublished?.(active.id, chosenOption, justification);
    }
  };

  return (
    <div className="p-4 bg-surface-panel-alt rounded-2xl border border-surface-border space-y-4 max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-surface-border">
        <div className="flex items-center gap-2">
          <Scale className="w-5 h-5 text-led-cyan" />
          <div>
            <h2 className="text-sm font-bold text-text-primary">
              RFC &amp; Tradeoff Arena — SDE-2 Architecture Judgment
            </h2>
            <p className="text-xs text-text-secondary">
              Model latency &amp; scaling math, choose between valid designs, and defend your RFC
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {TRADEOFF_SCENARIOS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => switchScenario(s)}
              className={`px-2.5 py-1 rounded-lg border text-xs font-code transition-colors ${
                s.id === active.id
                  ? 'bg-led-cyan/15 border-led-cyan text-led-cyan font-bold'
                  : 'bg-surface-desktop border-surface-border text-text-secondary'
              }`}
            >
              [{s.phaseId}] {s.id.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Context */}
      <div className="p-3.5 rounded-xl bg-surface-desktop border border-surface-border space-y-1">
        <div className="text-xs font-code font-bold text-text-primary">{t(active.title)}</div>
        <p className="text-xs text-text-secondary leading-relaxed">{t(active.context)}</p>
      </div>

      {/* Live Latency / Scale Calculator */}
      <div className="p-3.5 rounded-xl bg-surface-desktop border border-surface-border space-y-3">
        <div className="flex items-center justify-between text-xs font-code">
          <span className="inline-flex items-center gap-1.5 text-led-cyan font-semibold">
            <Calculator className="w-3.5 h-3.5" />
            <span>
              {active.sliderLabel}: {scaleVal.toLocaleString()} {active.sliderUnit}
            </span>
          </span>
          <span className="text-text-muted">Live Tradeoff Math</span>
        </div>

        <input
          type="range"
          min={active.sliderMin}
          max={active.sliderMax}
          value={scaleVal}
          onChange={(e) => setScaleVal(Number(e.target.value))}
          className="w-full accent-orange-500 cursor-pointer"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {([active.optionA, active.optionB] as const).map((opt) => {
            const isSelected = chosenOption === opt.id;
            const latency = opt.id === 'A' ? metrics.optionALatencyMs : metrics.optionBLatencyMs;
            const note = opt.id === 'A' ? metrics.optionANote : metrics.optionBNote;

            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setChosenOption(opt.id)}
                className={`p-3.5 rounded-xl border text-left space-y-2 transition-all ${
                  isSelected
                    ? 'bg-led-cyan/10 border-led-cyan'
                    : 'bg-surface-panel border-surface-border hover:border-surface-border-hover'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-code font-bold text-text-primary">
                    {t(opt.name)}
                  </span>
                  <span
                    className={`text-xs font-code font-bold px-2 py-0.5 rounded ${
                      latency > 100
                        ? 'bg-led-amber/15 text-led-amber'
                        : 'bg-led-emerald/15 text-led-emerald'
                    }`}
                  >
                    ~{latency}ms
                  </span>
                </div>
                <div className="text-[11px] text-led-emerald">+ {t(opt.pros)}</div>
                <div className="text-[11px] text-led-amber">- {t(opt.cons)}</div>
                <div className="text-[10px] font-code text-text-muted pt-1 border-t border-surface-border/50">
                  {opt.complexityOrCost} • {note}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* RFC Defense Box */}
      <div className="p-3.5 rounded-xl bg-surface-desktop border border-surface-border space-y-2.5">
        <label className="block text-[10px] font-code uppercase text-text-muted font-bold">
          Defend Your RFC Choice (Cite Latency / Cost / Failure Mode)
        </label>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={justification}
            onChange={(e) => setJustification(e.target.value)}
            placeholder="e.g. Option B uses B-Tree index seek in O(log N) instead of scanning skipped offset rows..."
            className="flex-1 px-3 py-1.5 rounded-lg bg-surface-panel border border-surface-border font-code text-xs text-text-primary focus:outline-none focus:border-led-cyan"
          />
          <Button
            variant="primary"
            size="sm"
            onClick={handlePublish}
            icon={<Send className="w-3.5 h-3.5" />}
          >
            Publish RFC
          </Button>
        </div>

        {result && (
          <div
            className={`p-3 rounded-lg border text-xs font-code flex items-start gap-2 ${
              result.passed
                ? 'bg-led-emerald/10 border-led-emerald/40 text-led-emerald'
                : 'bg-led-amber/10 border-led-amber/40 text-text-primary'
            }`}
          >
            {result.passed ? (
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-led-amber shrink-0 mt-0.5" />
            )}
            <div className="space-y-1">
              <div>{result.message}</div>
              {result.passed && (
                <div className="text-[11px] text-text-secondary">{t(active.staffSummary)}</div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
