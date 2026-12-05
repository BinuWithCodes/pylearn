import { CheckCircle2, AlertTriangle, ShieldCheck } from 'lucide-react';
import type { TestOutcome } from '../../runtime/types';

export interface TestResultsPanelProps {
  visibleTests: TestOutcome[];
  hiddenTests?: TestOutcome[];
  allPassed: boolean;
  score: number;
  className?: string;
}

export function TestResultsPanel({
  visibleTests,
  hiddenTests = [],
  allPassed,
  score,
  className = '',
}: TestResultsPanelProps) {
  const total = visibleTests.length + hiddenTests.length;
  if (total === 0) return null;

  return (
    <div className={`space-y-3 font-ui text-xs ${className}`}>
      {/* Header Banner */}
      <div
        className={`p-3 rounded-xl border flex items-center justify-between ${
          allPassed
            ? 'bg-led-emerald/10 border-led-emerald/40 text-led-emerald'
            : 'bg-led-amber/10 border-led-amber/40 text-led-amber'
        }`}
      >
        <div className="flex items-center gap-2">
          {allPassed ? (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          ) : (
            <AlertTriangle className="w-4 h-4 shrink-0" />
          )}
          <span className="font-semibold">
            {allPassed ? 'All Test Suites Passed Cleanly!' : 'Not yet: Some edge-case checks need attention'}
          </span>
        </div>

        <span className="font-code text-xs px-2 py-0.5 rounded bg-surface-desktop/80 border border-current font-bold">
          {Math.round(score * 100)}%
        </span>
      </div>

      {/* Visible Tests */}
      {visibleTests.length > 0 && (
        <div className="space-y-1.5">
          <span className="text-[10px] font-code text-text-muted uppercase tracking-wider block">
            Visible Test Suite
          </span>
          <div className="space-y-1">
            {visibleTests.map((t, idx) => (
              <div
                key={`vis-${idx}`}
                className="p-2.5 rounded-lg bg-surface-panel-alt border border-surface-border flex items-start justify-between gap-2"
              >
                <div className="flex items-center gap-2">
                  {t.passed ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-led-emerald shrink-0" />
                  ) : (
                    <AlertTriangle className="w-3.5 h-3.5 text-led-amber shrink-0" />
                  )}
                  <span className="font-code text-xs text-text-primary">{t.name}</span>
                </div>
                {t.message && !t.passed && (
                  <span className="text-[11px] text-led-amber font-code truncate max-w-[200px]">
                    {t.message}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Hidden CI Tests */}
      {hiddenTests.length > 0 && (
        <div className="space-y-1.5 pt-1">
          <div className="flex items-center gap-1.5 text-[10px] font-code text-led-cyan uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Hidden CI Edge-Case Suite</span>
          </div>
          <div className="space-y-1">
            {hiddenTests.map((t, idx) => (
              <div
                key={`hid-${idx}`}
                className="p-2.5 rounded-lg bg-surface-panel-alt border border-surface-border flex items-start justify-between gap-2"
              >
                <div className="flex items-center gap-2">
                  {t.passed ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-led-emerald shrink-0" />
                  ) : (
                    <AlertTriangle className="w-3.5 h-3.5 text-led-amber shrink-0" />
                  )}
                  <span className="font-code text-xs text-text-primary">{t.name}</span>
                </div>
                {t.message && !t.passed && (
                  <span className="text-[11px] text-led-amber font-code truncate max-w-[200px]">
                    {t.message}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
