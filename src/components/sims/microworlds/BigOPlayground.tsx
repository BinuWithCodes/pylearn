import { useState } from 'react';
import { TrendingUp, AlertTriangle, Play, Loader2, Code2 } from 'lucide-react';
import { Button } from '../../ui';
import { CodeEditor } from '../../editor/CodeEditor';
import { TracebackDemystifier } from '../../diagnostics/TracebackDemystifier';
import { pyodideClient } from '../../../runtime/pyodide-client';
import type { ComplexityPoint } from '../../../runtime/types';

const BENCHMARK_PRESETS: Record<string, { label: string; code: string }> = {
  linear: {
    label: 'Linear Scan O(N)',
    code: `def process_orders(orders):
    total = 0
    for order_id in orders:
        total += order_id
    return total`,
  },
  quadratic: {
    label: 'Nested Pairs O(N²)',
    code: `def process_orders(orders):
    pairs = 0
    for a in orders:
        for b in orders:
            if a == b:
                pairs += 1
    return pairs`,
  },
  constant: {
    label: 'Set/Dict Check O(1)',
    code: `def process_orders(orders):
    # Direct length + first/last check: constant work!
    return len(orders) > 0 and orders[0] + orders[-1]`,
  },
};

interface ComplexityCurve {
  name: string;
  bigO: string;
  color: string;
  calc: (n: number) => number;
  kadaiContext: string;
}

export function BigOPlayground() {
  const [nValue, setNValue] = useState<number>(100);
  const [selectedAlgo, setSelectedAlgo] = useState<string>('all');
  const [benchCode, setBenchCode] = useState<string>(BENCHMARK_PRESETS.quadratic.code);
  const [measuredPoints, setMeasuredPoints] = useState<ComplexityPoint[]>([]);
  const [benchError, setBenchError] = useState<string | null>(null);
  const [isBenchmarking, setIsBenchmarking] = useState(false);

  const handleRunBenchmark = async () => {
    setIsBenchmarking(true);
    setBenchError(null);
    try {
      const res = await pyodideClient.benchmarkComplexity(
        benchCode,
        'process_orders',
        [10, 40, 80, 140]
      );
      setMeasuredPoints(res.points);
      if (res.error) {
        setBenchError(res.error);
      }
    } catch (e: unknown) {
      setBenchError((e as Error).message);
    } finally {
      setIsBenchmarking(false);
    }
  };

  const curves: ComplexityCurve[] = [
    {
      name: 'Dictionary Lookup',
      bigO: 'O(1)',
      color: '#34D399', // emerald
      calc: () => 1,
      kadaiContext: 'Checking product price by ID: always 1 operation regardless of catalog size.',
    },
    {
      name: 'Binary Search (Sorted)',
      bigO: 'O(log N)',
      color: '#38BDF8', // cyan
      calc: (n) => Math.round(Math.log2(Math.max(1, n))),
      kadaiContext: 'B-Tree index lookup: halves the search space at each branch.',
    },
    {
      name: 'Linear Shelf Scan',
      bigO: 'O(N)',
      color: '#60A5FA', // sky blue
      calc: (n) => n,
      kadaiContext: 'Unindexed shelf loop: must inspect every item once.',
    },
    {
      name: 'Order Sorting (Timsort)',
      bigO: 'O(N log N)',
      color: '#F59E0B', // amber
      calc: (n) => Math.round(n * Math.log2(Math.max(1, n))),
      kadaiContext: 'Sorting orders by timestamp: efficient divide-and-conquer.',
    },
    {
      name: 'Nested Loop Pair Check',
      bigO: 'O(N²)',
      color: '#A78BFA', // violet crisis
      calc: (n) => n * n,
      kadaiContext: 'Naive duplicate checker: compares every order against every other order! Melts server at scale.',
    },
  ];

  // SVG dimensions
  const width = 560;
  const height = 240;
  const padding = 40;

  // Max scale calculation for normalization
  const maxN = 1000;
  const maxOps = 100000; // Cap visual display at 100k for SVG graph clarity

  return (
    <div className="p-3 sm:p-4 bg-surface-panel-alt rounded-xl border border-surface-border space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-code text-led-cyan uppercase font-bold tracking-wider">
          <TrendingUp className="w-4 h-4 shrink-0" />
          <span>Big-O Playground — Kadai Scaling & Algorithmic Curves</span>
        </div>
        <span className="text-[10px] font-code text-text-muted">
          Complexity Analysis Lab
        </span>
      </div>

      {/* Input Size Slider Controls */}
      <div className="p-3 bg-surface-desktop rounded-xl border border-surface-border space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-code text-text-primary">
            Input Size (N = Number of Kadai Orders):
          </span>
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => setSelectedAlgo('all')}
              className={`px-2 py-0.5 rounded text-[10px] font-code ${
                selectedAlgo === 'all'
                  ? 'bg-led-cyan text-text-inverse font-bold'
                  : 'text-text-muted hover:text-text-primary'
              }`}
            >
              All Curves
            </button>
            {curves.map((c) => (
              <button
                key={c.bigO}
                onClick={() => setSelectedAlgo(c.bigO)}
                className={`px-2 py-0.5 rounded text-[10px] font-code ${
                  selectedAlgo === c.bigO
                    ? 'bg-led-cyan text-text-inverse font-bold'
                    : 'text-text-muted hover:text-text-primary'
                }`}
              >
                {c.bigO}
              </button>
            ))}
          </div>
          <span className="text-xs font-code text-led-cyan font-bold px-2 py-0.5 rounded bg-led-cyan/15 border border-led-cyan/30">
            N = {nValue.toLocaleString()}
          </span>
        </div>

        <input
          type="range"
          min={10}
          max={maxN}
          step={10}
          value={nValue}
          onChange={(e) => setNValue(Number(e.target.value))}
          className="w-full h-1.5 bg-surface-panel rounded appearance-none cursor-pointer accent-led-cyan"
        />

        <div className="flex justify-between text-[10px] font-code text-text-muted">
          <span>10 (Small shop)</span>
          <span>250 (Daily batch)</span>
          <span>500 (Peak hour)</span>
          <span>1,000 (Diwali Rush)</span>
        </div>
      </div>

      {/* SVG Scaled Complexity Curve Graph */}
      <div className="p-3 bg-surface-desktop rounded-xl border border-surface-border space-y-2 overflow-x-auto">
        <div className="flex items-center justify-between text-[10px] font-code text-text-muted uppercase">
          <span>Operations Growth vs Input Size N</span>
          <span>Theoretical Complexity Curve</span>
        </div>

        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto min-w-[500px] overflow-visible"
        >
          {/* Grid lines */}
          <line
            x1={padding}
            y1={height - padding}
            x2={width - padding}
            y2={height - padding}
            stroke="#334155"
            strokeWidth="2"
          />
          <line
            x1={padding}
            y1={padding}
            x2={padding}
            y2={height - padding}
            stroke="#334155"
            strokeWidth="2"
          />

          {/* Axes labels */}
          <text
            x={width - padding}
            y={height - padding + 20}
            fill="#94A3B8"
            fontSize="10"
            fontFamily="monospace"
            textAnchor="end"
          >
            Input Size N →
          </text>
          <text
            x={padding}
            y={padding - 10}
            fill="#94A3B8"
            fontSize="10"
            fontFamily="monospace"
          >
            ↑ Operations
          </text>

          {/* Current N reference line */}
          {(() => {
            const currentX = padding + (nValue / maxN) * (width - 2 * padding);
            return (
              <line
                x1={currentX}
                y1={padding}
                x2={currentX}
                y2={height - padding}
                stroke="#38BDF8"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                opacity="0.6"
              />
            );
          })()}

          {/* Render curves */}
          {curves.map((curve) => {
            const isVisible = selectedAlgo === 'all' || selectedAlgo === curve.bigO;
            if (!isVisible) return null;

            // Compute points for SVG path
            const samplePoints: string[] = [];
            const steps = 40;
            for (let i = 0; i <= steps; i++) {
              const sampleN = (i / steps) * maxN;
              const ops = curve.calc(sampleN);
              const clampedOps = Math.min(ops, maxOps);

              const x = padding + (sampleN / maxN) * (width - 2 * padding);
              const y = height - padding - (clampedOps / maxOps) * (height - 2 * padding);
              samplePoints.push(`${x},${y}`);
            }

            // Current N dot
            const currOps = curve.calc(nValue);
            const currClamped = Math.min(currOps, maxOps);
            const dotX = padding + (nValue / maxN) * (width - 2 * padding);
            const dotY = height - padding - (currClamped / maxOps) * (height - 2 * padding);

            return (
              <g key={curve.bigO}>
                <polyline
                  fill="none"
                  stroke={curve.color}
                  strokeWidth="2.5"
                  points={samplePoints.join(' ')}
                  opacity="0.8"
                />
                <circle cx={dotX} cy={dotY} r="4.5" fill={curve.color} />
              </g>
            );
          })}

          {/* Measured Python Pyodide trace points */}
          {measuredPoints.length > 0 && (() => {
            const plotted = measuredPoints.map((pt) => {
              const x = padding + (pt.n / maxN) * (width - 2 * padding);
              const clampedSteps = Math.min(pt.steps, maxOps);
              const y = height - padding - (clampedSteps / maxOps) * (height - 2 * padding);
              return { x, y, pt };
            });
            return (
              <g>
                <polyline
                  fill="none"
                  stroke="#F472B6"
                  strokeWidth="2.5"
                  strokeDasharray="5 3"
                  points={plotted.map((p) => `${p.x},${p.y}`).join(' ')}
                />
                {plotted.map((p) => (
                  <g key={p.pt.n}>
                    <rect
                      x={p.x - 4}
                      y={p.y - 4}
                      width="8"
                      height="8"
                      transform={`rotate(45 ${p.x} ${p.y})`}
                      fill="#F472B6"
                    />
                  </g>
                ))}
              </g>
            );
          })()}
        </svg>
      </div>

      {/* Real-Time Cost Table for Current N */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {curves.map((c) => {
          const ops = c.calc(nValue);
          const isDanger = c.bigO === 'O(N²)' && nValue >= 200;

          return (
            <div
              key={c.bigO}
              className={`p-3 rounded-xl border transition-all ${
                isDanger
                  ? 'bg-led-amber/10 border-led-amber/40 shadow-sm'
                  : 'bg-surface-desktop border-surface-border'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-code font-bold text-text-primary">
                  {c.name}
                </span>
                <span
                  className="text-xs font-code font-bold px-1.5 py-0.5 rounded"
                  style={{ color: c.color, backgroundColor: `${c.color}20` }}
                >
                  {c.bigO}
                </span>
              </div>

              <div className="flex items-center justify-between text-xs font-code my-1">
                <span className="text-text-muted">Operations:</span>
                <span className={`font-bold ${isDanger ? 'text-led-amber' : 'text-text-primary'}`}>
                  {ops.toLocaleString()} ops
                </span>
              </div>

              <p className="text-[11px] text-text-secondary leading-tight mt-1">
                {c.kadaiContext}
              </p>
            </div>
          );
        })}
      </div>

      {/* Kadai Production Insight Card */}
      <div className="p-3.5 bg-surface-desktop rounded-xl border border-led-amber/30 flex items-start gap-3">
        <AlertTriangle className="w-4 h-4 text-led-amber shrink-0 mt-0.5" />
        <div className="space-y-0.5">
          <div className="text-xs font-code font-bold text-led-amber uppercase">
            Kadai Production Rule: Never ship O(N²) to a live checkout route
          </div>
          <p className="text-xs text-text-secondary leading-relaxed">
            At N = {nValue.toLocaleString()} orders, an O(1) dict lookup takes{' '}
            <strong className="text-led-emerald">1 operation</strong>, while a naive O(N²) loop takes{' '}
            <strong className="text-led-amber">{(nValue * nValue).toLocaleString()} operations</strong>.
            During Diwali flash sales (P11), that difference turns a 5ms request into a 30-second database lockup!
          </p>
        </div>
      </div>

      {/* Measure Your Python Live Benchmark */}
      <div className="p-3.5 bg-surface-desktop rounded-xl border border-surface-border space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-code font-bold text-led-cyan">
            <Code2 className="w-4 h-4" />
            <span>Measure Your Python (sys.settrace Benchmark for `process_orders(orders)`)</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {Object.entries(BENCHMARK_PRESETS).map(([key, preset]) => (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setBenchCode(preset.code);
                  setMeasuredPoints([]);
                  setBenchError(null);
                }}
                className="px-2 py-0.5 rounded bg-surface-panel border border-surface-border text-[10px] font-code text-text-secondary hover:text-led-cyan hover:border-led-cyan/40"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <CodeEditor
          value={benchCode}
          onChange={setBenchCode}
          onRun={handleRunBenchmark}
          minHeight="140px"
        />

        <div className="flex flex-wrap items-center justify-between gap-2">
          <Button
            variant="primary"
            size="sm"
            onClick={handleRunBenchmark}
            disabled={isBenchmarking}
            className="text-xs font-code gap-1.5"
          >
            {isBenchmarking ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isBenchmarking ? 'Benchmarking in Pyodide...' : 'Benchmark in Python'}</span>
          </Button>
          <span className="text-[10px] font-code text-text-muted">
            Runs N = [10, 40, 80, 140] &amp; plots pink dashed curve above
          </span>
        </div>

        {measuredPoints.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {measuredPoints.map((pt) => (
              <div
                key={pt.n}
                className="p-2 rounded-lg bg-surface-panel border border-surface-border text-xs font-code"
              >
                <div className="text-text-muted text-[10px]">N = {pt.n}</div>
                <div className="font-bold text-led-cyan">{pt.steps.toLocaleString()} steps</div>
                <div className="text-[10px] text-text-muted">{pt.ms} ms</div>
              </div>
            ))}
          </div>
        )}

        {benchError && <TracebackDemystifier rawTraceback={benchError} />}
      </div>
    </div>
  );
}
