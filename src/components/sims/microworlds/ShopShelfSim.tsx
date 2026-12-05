import { useState } from 'react';
import { ShoppingBag, ArrowRight, Plus, Trash2, Scissors, Gauge, Play, Loader2 } from 'lucide-react';
import { Button } from '../../ui';
import { CodeEditor } from '../../editor/CodeEditor';
import { TracebackDemystifier } from '../../diagnostics/TracebackDemystifier';
import { pyodideClient } from '../../../runtime/pyodide-client';

const DEFAULT_CASHIER_CODE = `# Kadai Morning Rush: Drain all 40 orders from the queue!
# Try changing list.pop(0) to collections.deque(orders).popleft() and compare trace steps.
from collections import deque

def drain_orders(orders):
    processed = 0
    while orders:
        orders.pop(0)  # O(N) shift per order! Switch to deque.popleft() for O(1)
        processed += 1
    return processed

queue = [f"order_{i}" for i in range(40)]
result = drain_orders(queue)
`;

export function ShopShelfSim() {
  const [shelf, setShelf] = useState<string[]>(['rice', 'dal', 'oil', 'tea', 'sugar']);
  const [sliceStart, setSliceStart] = useState<number>(1);
  const [sliceEnd, setSliceEnd] = useState<number>(4);
  const [lastOpCost, setLastOpCost] = useState<{ name: string; cost: number; bigO: string } | null>({
    name: 'Initial State',
    cost: 5,
    bigO: 'O(N)',
  });
  const [shiftingIndex, setShiftingIndex] = useState<number | null>(null);
  const [cashierCode, setCashierCode] = useState<string>(DEFAULT_CASHIER_CODE);
  const [traceSteps, setTraceSteps] = useState<number | null>(null);
  const [traceError, setTraceError] = useState<string | null>(null);
  const [isTracing, setIsTracing] = useState(false);

  const handleTraceCashier = async () => {
    setIsTracing(true);
    setTraceError(null);
    setTraceSteps(null);
    try {
      const traceRes = await pyodideClient.traceCode(cashierCode, 1000, 3000);
      if (traceRes.error) {
        setTraceError(`${traceRes.error.type}: ${traceRes.error.message}`);
      } else {
        setTraceSteps(traceRes.totalSteps);
      }
    } catch (e: unknown) {
      setTraceError((e as Error).message);
    } finally {
      setIsTracing(false);
    }
  };

  const handleAppend = () => {
    const newItem = `item_${shelf.length + 1}`;
    setShelf([...shelf, newItem]);
    setLastOpCost({
      name: `append("${newItem}")`,
      cost: 1,
      bigO: 'O(1) Constant Time',
    });
    setShiftingIndex(null);
  };

  const handleInsertAtZero = () => {
    const newItem = `front_${Date.now().toString().slice(-2)}`;
    setShiftingIndex(0);
    setTimeout(() => {
      setShelf([newItem, ...shelf]);
      setLastOpCost({
        name: `insert(0, "${newItem}")`,
        cost: shelf.length + 1,
        bigO: `O(N) Linear Time — shifted ${shelf.length} items right!`,
      });
      setShiftingIndex(null);
    }, 400);
  };

  const handlePopEnd = () => {
    if (shelf.length === 0) return;
    setShelf(shelf.slice(0, -1));
    setLastOpCost({
      name: 'pop() from end',
      cost: 1,
      bigO: 'O(1) Constant Time',
    });
    setShiftingIndex(null);
  };

  const handlePopZero = () => {
    if (shelf.length === 0) return;
    setShiftingIndex(0);
    setTimeout(() => {
      setShelf(shelf.slice(1));
      setLastOpCost({
        name: 'pop(0) from front',
        cost: shelf.length - 1,
        bigO: `O(N) Linear Time — shifted ${shelf.length - 1} items left!`,
      });
      setShiftingIndex(null);
    }, 400);
  };

  const slicedItems = shelf.slice(sliceStart, sliceEnd);

  return (
    <div className="p-3 sm:p-4 bg-surface-panel-alt rounded-xl border border-surface-border space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-code text-led-cyan uppercase font-bold tracking-wider">
          <ShoppingBag className="w-4 h-4 shrink-0" />
          <span>ShopShelfSim — Kadai Shelf Lists & Array Costs</span>
        </div>
        <span className="text-[10px] font-code text-text-muted">
          P1 Data Structure Micro-World
        </span>
      </div>

      {/* Visual Shelf Display with Indices */}
      <div className="p-4 bg-surface-desktop rounded-xl border border-surface-border overflow-x-auto space-y-3">
        <div className="text-[10px] font-code text-text-muted uppercase tracking-wider mb-1">
          Shelf Memory Slots (Physical Contiguous Array)
        </div>

        <div className="flex items-center gap-2 min-w-[500px]">
          {shelf.map((item, idx) => {
            const isSliced = idx >= sliceStart && idx < sliceEnd;
            const negIdx = idx - shelf.length;
            const isShifted = shiftingIndex !== null && idx >= shiftingIndex;

            return (
              <div
                key={idx}
                className={`flex-1 flex flex-col items-center gap-1 p-2 rounded-xl border transition-all ${
                  isShifted
                    ? 'translate-x-3 border-led-amber/60 bg-led-amber/10'
                    : isSliced
                    ? 'border-led-cyan bg-led-cyan/10 shadow-sm shadow-led-cyan/10'
                    : 'border-surface-border bg-surface-panel'
                }`}
              >
                {/* Positive Index */}
                <span className="text-[10px] font-code text-led-cyan font-bold">
                  [{idx}]
                </span>

                {/* Item Box */}
                <div className="w-full py-2 px-1 text-center font-code text-xs font-semibold text-text-primary bg-surface-desktop rounded-lg border border-surface-border">
                  {item}
                </div>

                {/* Negative Index */}
                <span className="text-[10px] font-code text-text-muted">
                  [{negIdx}]
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Slicing Visualizer Controls */}
      <div className="p-3 bg-surface-desktop rounded-xl border border-surface-border space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-code text-text-primary">
            <Scissors className="w-3.5 h-3.5 text-led-cyan" />
            <span className="font-semibold">
              Python Slice: shelf[{sliceStart}:{sliceEnd}]
            </span>
          </div>
          <span className="text-xs font-code text-led-cyan font-bold">
            Extracts {slicedItems.length} items: [{slicedItems.map((s) => `"${s}"`).join(', ')}]
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-1">
          <div className="space-y-1">
            <div className="flex justify-between text-[10px] font-code text-text-muted">
              <span>Start index ({sliceStart})</span>
            </div>
            <input
              type="range"
              min={0}
              max={shelf.length}
              value={sliceStart}
              onChange={(e) => setSliceStart(Math.min(Number(e.target.value), sliceEnd))}
              className="w-full h-1.5 bg-surface-panel rounded appearance-none cursor-pointer accent-led-cyan"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-[10px] font-code text-text-muted">
              <span>End index (exclusive: {sliceEnd})</span>
            </div>
            <input
              type="range"
              min={0}
              max={shelf.length}
              value={sliceEnd}
              onChange={(e) => setSliceEnd(Math.max(Number(e.target.value), sliceStart))}
              className="w-full h-1.5 bg-surface-panel rounded appearance-none cursor-pointer accent-led-cyan"
            />
          </div>
        </div>
      </div>

      {/* Array Operations & Shift Cost Counter */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Buttons */}
        <div className="p-3 bg-surface-desktop rounded-xl border border-surface-border space-y-2">
          <div className="text-[10px] font-code text-text-muted uppercase">
            Test List Operations
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={handleAppend}
              className="text-xs font-code gap-1 justify-start"
            >
              <Plus className="w-3 h-3 text-led-emerald" />
              <span>append() [O(1)]</span>
            </Button>

            <Button
              variant="secondary"
              size="sm"
              onClick={handleInsertAtZero}
              className="text-xs font-code gap-1 justify-start"
            >
              <ArrowRight className="w-3 h-3 text-led-amber" />
              <span>insert(0) [O(N)]</span>
            </Button>

            <Button
              variant="secondary"
              size="sm"
              onClick={handlePopEnd}
              disabled={shelf.length === 0}
              className="text-xs font-code gap-1 justify-start"
            >
              <Trash2 className="w-3 h-3 text-led-emerald" />
              <span>pop() [O(1)]</span>
            </Button>

            <Button
              variant="secondary"
              size="sm"
              onClick={handlePopZero}
              disabled={shelf.length === 0}
              className="text-xs font-code gap-1 justify-start"
            >
              <Trash2 className="w-3 h-3 text-led-amber" />
              <span>pop(0) [O(N)]</span>
            </Button>
          </div>
        </div>

        {/* Shift Cost Telemetry Card */}
        {lastOpCost && (
          <div className="p-3 bg-surface-desktop rounded-xl border border-surface-border space-y-1.5 flex flex-col justify-center">
            <div className="flex items-center justify-between text-xs font-code">
              <span className="text-text-muted">Last Executed:</span>
              <span className="text-text-primary font-bold">{lastOpCost.name}</span>
            </div>
            <div className="flex items-center justify-between text-xs font-code">
              <span className="text-text-muted">Shift Cost:</span>
              <span className="text-led-cyan font-bold">{lastOpCost.cost} operations</span>
            </div>
            <div className="flex items-center justify-between text-xs font-code">
              <span className="text-text-muted">Complexity:</span>
              <span
                className={`font-bold ${
                  lastOpCost.bigO.includes('O(1)') ? 'text-led-emerald' : 'text-led-amber'
                }`}
              >
                {lastOpCost.bigO}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Python Cashier SLA Budget Challenge (Pyodide traceCode) */}
      <div className="p-3.5 bg-surface-desktop rounded-xl border border-surface-border space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-code font-bold text-led-cyan">
            <Gauge className="w-4 h-4" />
            <span>Python Cashier SLA Challenge (sys.settrace Step Counter)</span>
          </div>
          <span className="text-[10px] font-code text-text-muted">
            Goal: Drain 40 orders in ≤ 220 Python trace steps
          </span>
        </div>

        <CodeEditor
          value={cashierCode}
          onChange={setCashierCode}
          onRun={handleTraceCashier}
          minHeight="170px"
        />

        <div className="flex flex-wrap items-center justify-between gap-2">
          <Button
            variant="primary"
            size="sm"
            onClick={handleTraceCashier}
            disabled={isTracing}
            className="text-xs font-code gap-1.5"
          >
            {isTracing ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isTracing ? 'Tracing in Pyodide...' : 'Trace Step Cost in Python'}</span>
          </Button>

          {traceSteps !== null && (
            <span
              className={`px-2.5 py-1 rounded-lg border text-xs font-code font-bold ${
                traceSteps <= 220
                  ? 'bg-led-emerald/15 text-led-emerald border-led-emerald/40'
                  : 'bg-led-amber/15 text-led-amber border-led-amber/40'
              }`}
            >
              Measured: {traceSteps} Python steps{' '}
              {traceSteps <= 220 ? '— SLA Met! O(1) pops' : '— Check loop / try deque.popleft()'}
            </span>
          )}
        </div>

        {traceError && <TracebackDemystifier rawTraceback={traceError} />}
      </div>
    </div>
  );
}
