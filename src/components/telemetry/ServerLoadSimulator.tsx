import { useState } from 'react';
import {
  Activity,
  AlertTriangle,
  Database,
  Layers,
  ShieldAlert,
  ShieldCheck,
  Zap,
  Server,
  Gauge,
} from 'lucide-react';
import { computeLoadState } from './load-engine';
import type { LoadMitigations } from './types';

export function ServerLoadSimulator() {
  const [multiplier, setMultiplier] = useState<number>(1);
  const [mitigations, setMitigations] = useState<LoadMitigations>({
    redisCache: false,
    poolBouncer: false,
    readReplica: false,
    rateLimiter: false,
    circuitBreaker: false,
  });

  const state = computeLoadState(multiplier, mitigations);
  const poolPercentage = (state.dbPoolActive / state.dbPoolMax) * 100;

  const toggleMitigation = (key: keyof LoadMitigations) => {
    setMitigations((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const mitigationControls: {
    key: keyof LoadMitigations;
    label: string;
    phase: string;
    effect: string;
  }[] = [
    { key: 'redisCache', label: 'Redis Cache-Aside', phase: 'P8', effect: '-75% latency, 88% hit rate' },
    { key: 'poolBouncer', label: 'PgBouncer Pool (60)', phase: 'P4', effect: '3x DB connection capacity' },
    { key: 'readReplica', label: 'Read Replica', phase: 'P11', effect: '-72% replication lag' },
    { key: 'rateLimiter', label: 'Token-Bucket Limiter', phase: 'P6', effect: 'Sheds bursts before DB stalls' },
    { key: 'circuitBreaker', label: 'Circuit Breaker', phase: 'P10', effect: 'Fail-fast half-open recovery' },
  ];

  return (
    <div className="p-4 bg-surface-panel-alt rounded-xl border border-surface-border space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-surface-border">
        <div>
          <div className="flex items-center gap-2 text-xs font-code text-led-cyan uppercase font-bold tracking-wider">
            <Activity className="w-4 h-4" />
            <span>Interactive Server Load &amp; Architecture Simulator</span>
          </div>
          <p className="text-xs text-text-secondary">
            Drag traffic from 1x to 100x and toggle production mitigations to prevent collapse
          </p>
        </div>

        <div className="flex items-center gap-1.5 p-1 bg-surface-desktop rounded-lg border border-surface-border">
          <button
            type="button"
            onClick={() => setMultiplier(1)}
            className={`px-3 py-1 rounded text-xs font-code transition-all ${
              multiplier === 1
                ? 'bg-led-emerald text-text-inverse font-bold'
                : 'text-text-muted hover:text-text-primary'
            }`}
          >
            1x (Dev)
          </button>
          <button
            type="button"
            onClick={() => setMultiplier(10)}
            className={`px-3 py-1 rounded text-xs font-code transition-all ${
              multiplier === 10
                ? 'bg-led-amber text-text-inverse font-bold'
                : 'text-text-muted hover:text-text-primary'
            }`}
          >
            10x (Peak)
          </button>
          <button
            type="button"
            onClick={() => setMultiplier(100)}
            className={`px-3 py-1 rounded text-xs font-code transition-all ${
              multiplier === 100
                ? 'bg-led-violet text-text-inverse font-bold'
                : 'text-text-muted hover:text-text-primary'
            }`}
          >
            100x (Diwali Meltdown)
          </button>
        </div>
      </div>

      <div className="p-3.5 bg-surface-desktop rounded-xl border border-surface-border space-y-2">
        <div className="flex items-center justify-between text-xs font-code">
          <span className="text-text-primary font-semibold">
            Traffic Load Slider: <span className="text-led-cyan">{multiplier}x</span>
          </span>
          <span className="text-text-muted">
            Cache Hit Rate: <strong className="text-led-emerald">{state.cacheHitRatePercent}%</strong>
          </span>
        </div>
        <input
          type="range"
          min={1}
          max={100}
          value={multiplier}
          aria-label="Traffic Load Multiplier"
          onChange={(e) => setMultiplier(Number(e.target.value))}
          className="w-full accent-orange-500 cursor-pointer"
        />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="p-3 bg-surface-desktop rounded-xl border border-surface-border space-y-1">
          <div className="flex items-center justify-between text-[10px] font-code text-text-muted uppercase">
            <span>Throughput</span>
            <Zap className="w-3.5 h-3.5 text-led-cyan" />
          </div>
          <div className="text-lg font-code font-bold text-text-primary">
            {state.requestsPerSecond.toLocaleString()} <span className="text-xs text-text-muted font-normal">RPS</span>
          </div>
        </div>

        <div className="p-3 bg-surface-desktop rounded-xl border border-surface-border space-y-1">
          <div className="flex items-center justify-between text-[10px] font-code text-text-muted uppercase">
            <span>P95 Latency</span>
            <Activity className="w-3.5 h-3.5 text-led-amber" />
          </div>
          <div
            className={`text-lg font-code font-bold ${
              state.p95LatencyMs > 500
                ? 'text-led-violet'
                : state.p95LatencyMs > 50
                ? 'text-led-amber'
                : 'text-led-emerald'
            }`}
          >
            {state.p95LatencyMs} <span className="text-xs text-text-muted font-normal">ms</span>
          </div>
        </div>

        <div className="p-3 bg-surface-desktop rounded-xl border border-surface-border space-y-1">
          <div className="flex items-center justify-between text-[10px] font-code text-text-muted uppercase">
            <span>Queue Depth</span>
            <Layers className="w-3.5 h-3.5 text-led-cyan" />
          </div>
          <div className="text-lg font-code font-bold text-text-primary">
            {state.queueDepth} <span className="text-xs text-text-muted font-normal">tasks</span>
          </div>
        </div>

        <div className="p-3 bg-surface-desktop rounded-xl border border-surface-border space-y-1">
          <div className="flex items-center justify-between text-[10px] font-code text-text-muted uppercase">
            <span>Replica Lag</span>
            <Gauge className="w-3.5 h-3.5 text-led-amber" />
          </div>
          <div
            className={`text-lg font-code font-bold ${
              state.replicationLagMs > 300 ? 'text-led-violet' : state.replicationLagMs > 50 ? 'text-led-amber' : 'text-led-emerald'
            }`}
          >
            {state.replicationLagMs} <span className="text-xs text-text-muted font-normal">ms</span>
          </div>
        </div>

        <div className="p-3 bg-surface-desktop rounded-xl border border-surface-border space-y-1 col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between text-[10px] font-code text-text-muted uppercase">
            <span>Circuit Breaker</span>
            {state.circuitBreakerStatus === 'closed' ? (
              <ShieldCheck className="w-3.5 h-3.5 text-led-emerald" />
            ) : (
              <ShieldAlert className="w-3.5 h-3.5 text-led-violet" />
            )}
          </div>
          <div
            className={`text-xs font-code font-bold uppercase ${
              state.circuitBreakerStatus === 'closed'
                ? 'text-led-emerald'
                : state.circuitBreakerStatus === 'half-open'
                ? 'text-led-amber'
                : 'text-led-violet'
            }`}
          >
            {state.circuitBreakerStatus === 'closed'
              ? 'CLOSED (HEALTHY)'
              : state.circuitBreakerStatus === 'half-open'
              ? 'HALF-OPEN (DEGRADED)'
              : 'TRIPPED (SHEDDING)'}
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-1.5 text-[11px] font-code uppercase text-text-muted font-semibold">
          <Server className="w-3.5 h-3.5 text-led-cyan" />
          <span>Toggle Production Architecture Layers</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
          {mitigationControls.map((ctrl) => {
            const active = Boolean(mitigations[ctrl.key]);
            return (
              <button
                key={ctrl.key}
                type="button"
                onClick={() => toggleMitigation(ctrl.key)}
                className={`p-2.5 rounded-xl border text-left transition-all ${
                  active
                    ? 'bg-led-emerald/15 border-led-emerald text-text-primary'
                    : 'bg-surface-desktop border-surface-border text-text-secondary hover:border-surface-border-hover'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-code font-bold">
                  <span>{ctrl.label}</span>
                  <span className="text-[10px] text-led-cyan">{ctrl.phase}</span>
                </div>
                <div className="text-[10px] text-text-muted mt-0.5">{ctrl.effect}</div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-3.5 bg-surface-desktop rounded-xl border border-surface-border space-y-2">
        <div className="flex items-center justify-between text-xs font-code">
          <div className="flex items-center gap-1.5 text-text-primary font-semibold">
            <Database className="w-3.5 h-3.5 text-led-cyan" />
            <span>SQLite/PostgreSQL Connection Pool</span>
          </div>
          <span className="text-text-muted">
            {state.dbPoolActive} / {state.dbPoolMax} connections active ({poolPercentage.toFixed(0)}%)
          </span>
        </div>

        <div className="w-full h-3 bg-surface-panel rounded-full overflow-hidden border border-surface-border">
          <div
            className={`h-full transition-all duration-300 ${
              poolPercentage >= 95
                ? 'bg-led-violet'
                : poolPercentage > 75
                ? 'bg-led-amber'
                : 'bg-led-emerald'
            }`}
            style={{ width: `${Math.min(100, poolPercentage)}%` }}
          />
        </div>
      </div>

      {state.circuitBreakerStatus === 'tripped' ? (
        <div className="p-3.5 rounded-xl bg-led-violet/10 border border-led-violet/40 space-y-2">
          <div className="flex items-center gap-2 text-xs font-code font-bold text-led-violet uppercase">
            <AlertTriangle className="w-4 h-4 text-led-violet" />
            <span>Incident Alert: {multiplier}x Traffic Collapse</span>
          </div>
          <p className="text-xs text-text-primary leading-relaxed">
            The DB connection pool is saturated! Unindexed queries and synchronous writes stalled workers.
            The circuit breaker tripped, rejecting <strong>{state.droppedRequestsPercent}%</strong> of checkout requests.
          </p>
          <div className="text-[11px] font-code text-led-amber">
            Try toggling Redis Cache-Aside + PgBouncer Pool + Read Replica above to stabilize p95 latency.
          </div>
        </div>
      ) : state.p95LatencyMs > 50 || state.circuitBreakerStatus === 'half-open' ? (
        <div className="p-3.5 rounded-xl bg-led-amber/10 border border-led-amber/40 space-y-1">
          <div className="flex items-center gap-2 text-xs font-code font-bold text-led-amber uppercase">
            <Activity className="w-4 h-4 text-led-amber" />
            <span>Elevated Load Warning ({multiplier}x Traffic)</span>
          </div>
          <p className="text-xs text-text-secondary leading-relaxed">
            Pool usage is {poolPercentage.toFixed(0)}% and P95 latency is {state.p95LatencyMs}ms (dropped: {state.droppedRequestsPercent}%).
            Enable caching or pooling to regain sub-50ms headroom.
          </p>
        </div>
      ) : (
        <div className="p-3.5 rounded-xl bg-led-emerald/10 border border-led-emerald/40 space-y-1">
          <div className="flex items-center gap-2 text-xs font-code font-bold text-led-emerald uppercase">
            <ShieldCheck className="w-4 h-4 text-led-emerald" />
            <span>Healthy Production State ({multiplier}x Traffic)</span>
          </div>
          <p className="text-xs text-text-secondary leading-relaxed">
            P95 latency is {state.p95LatencyMs}ms with {state.droppedRequestsPercent}% dropped requests. Architecture is absorbing load cleanly.
          </p>
        </div>
      )}
    </div>
  );
}
