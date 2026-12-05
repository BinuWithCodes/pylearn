import { useState, useEffect, useRef } from 'react';
import { Bot, Play, RotateCcw, ArrowRight, PackageCheck, Ban, Code2, Loader2 } from 'lucide-react';
import { Button } from '../../ui';
import { CodeEditor } from '../../editor/CodeEditor';
import { TracebackDemystifier } from '../../diagnostics/TracebackDemystifier';
import { pyodideClient } from '../../../runtime/pyodide-client';

interface RobotTraceEvent {
  x: number;
  y: number;
  action: 'move' | 'skip' | 'pick' | 'break';
  basket: string[];
  log: string;
}

const DEFAULT_ROBOT_PYTHON = `# Edit Python to steer the Kadai warehouse bot!
# Built-ins provided by Kadai runtime:
#   move_right(), scan() -> {"type": "empty"|"shelf"|"obstacle", "item": str|None}, pick()

for step in range(5):
    move_right()
    slot = scan()
    if slot["type"] == "obstacle":
        break
    if slot["type"] == "empty":
        continue
    if slot["type"] == "shelf":
        if len(basket) >= 3:
            break
        pick()
`;

interface GridCell {
  x: number;
  y: number;
  type: 'empty' | 'shelf' | 'obstacle' | 'target';
  item?: string;
}

export function CodeRobotSim() {
  const [robotPos, setRobotPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [basket, setBasket] = useState<string[]>([]);
  const [containerType, setContainerType] = useState<'stack' | 'queue'>('stack');
  const [isRunning, setIsRunning] = useState(false);
  const [logMessage, setLogMessage] = useState<string>('Ready: Robot at (0, 0) — edit Python & click Run Loop');
  const [pythonCode, setPythonCode] = useState<string>(DEFAULT_ROBOT_PYTHON);
  const [pyError, setPyError] = useState<string | null>(null);
  const [isCompiling, setIsCompiling] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // 6x6 Warehouse Grid
  const gridCells: GridCell[] = [
    { x: 0, y: 0, type: 'empty' },
    { x: 1, y: 0, type: 'shelf', item: 'rice' },
    { x: 2, y: 0, type: 'empty' },
    { x: 3, y: 0, type: 'shelf', item: 'dal' },
    { x: 4, y: 0, type: 'obstacle' },
    { x: 5, y: 0, type: 'shelf', item: 'tea' },

    { x: 0, y: 1, type: 'empty' },
    { x: 1, y: 1, type: 'shelf', item: 'oil' },
    { x: 2, y: 1, type: 'empty' },
    { x: 3, y: 1, type: 'empty' },
    { x: 4, y: 1, type: 'shelf', item: 'sugar' },
    { x: 5, y: 1, type: 'empty' },
  ];

  const handleReset = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setRobotPos({ x: 0, y: 0 });
    setBasket([]);
    setIsRunning(false);
    setPyError(null);
    setLogMessage('Reset: Robot back at start (0, 0).');
  };

  const replayEvents = (events: RobotTraceEvent[], idx: number) => {
    if (idx >= events.length) {
      setIsRunning(false);
      setLogMessage((prev) =>
        events.length > 0 ? `${events[events.length - 1].log} (Python run finished)` : prev
      );
      return;
    }
    const ev = events[idx];
    setRobotPos({ x: ev.x, y: ev.y });
    setBasket(ev.basket);
    setLogMessage(ev.log);
    timerRef.current = setTimeout(() => {
      replayEvents(events, idx + 1);
    }, 550);
  };

  const handleStartLoop = async () => {
    handleReset();
    setIsCompiling(true);
    setIsRunning(true);
    setLogMessage('Executing your Python loop inside Pyodide...');

    const harness = `
import json

_grid = ${JSON.stringify(
      [
        { x: 0, y: 0, type: 'empty', item: null },
        { x: 1, y: 0, type: 'shelf', item: 'rice' },
        { x: 2, y: 0, type: 'empty', item: null },
        { x: 3, y: 0, type: 'shelf', item: 'dal' },
        { x: 4, y: 0, type: 'obstacle', item: null },
        { x: 5, y: 0, type: 'shelf', item: 'tea' },
        { x: 0, y: 1, type: 'empty', item: null },
        { x: 1, y: 1, type: 'shelf', item: 'oil' },
        { x: 2, y: 1, type: 'empty', item: null },
        { x: 3, y: 1, type: 'empty', item: null },
        { x: 4, y: 1, type: 'shelf', item: 'sugar' },
        { x: 5, y: 1, type: 'empty', item: null },
      ]
    )}
_pos = {'x': 0, 'y': 0}
basket = []
_events = []

def _cell_at(x, y):
    for c in _grid:
        if c['x'] == x and c['y'] == y:
            return c
    return None

def move_right():
    if _pos['x'] + 1 < 6:
        _pos['x'] += 1
    elif _pos['y'] == 0:
        _pos['x'] = 0
        _pos['y'] = 1
    c = _cell_at(_pos['x'], _pos['y'])
    action = 'break' if (c and c['type'] == 'obstacle') else ('skip' if (c and c['type'] == 'empty') else 'move')
    msg = (
        f"Obstacle at ({_pos['x']}, {_pos['y']})!"
        if action == 'break'
        else f"Moved to ({_pos['x']}, {_pos['y']}) [{c['type'] if c else 'edge'}]"
    )
    _events.append({'x': _pos['x'], 'y': _pos['y'], 'action': action, 'basket': list(basket), 'log': msg})

def move_down():
    if _pos['y'] < 1:
        _pos['y'] += 1
    _events.append({'x': _pos['x'], 'y': _pos['y'], 'action': 'move', 'basket': list(basket), 'log': f"Moved down to ({_pos['x']}, {_pos['y']})"})

def scan():
    c = _cell_at(_pos['x'], _pos['y'])
    return {'type': c['type'], 'item': c['item']} if c else {'type': 'empty', 'item': None}

def pick():
    c = _cell_at(_pos['x'], _pos['y'])
    if c and c['type'] == 'shelf' and c['item']:
        basket.append(c['item'])
        _events.append({'x': _pos['x'], 'y': _pos['y'], 'action': 'pick', 'basket': list(basket), 'log': f"Picked '{c['item']}' at ({_pos['x']}, {_pos['y']}). Basket: {len(basket)}"})

${pythonCode
  .split('\n')
  .map((line) => line)
  .join('\n')}

print("__ROBOT_EVENTS__:" + json.dumps(_events))
`;

    try {
      const res = await pyodideClient.runCode(harness, 3000);
      setIsCompiling(false);
      if (res.stderr) {
        setIsRunning(false);
        setPyError(res.stderr);
        setLogMessage('Not yet: check the Python traceback below to guide your robot.');
        return;
      }

      const markerLine = res.stdout
        .split('\n')
        .find((l) => l.startsWith('__ROBOT_EVENTS__:'));
      if (!markerLine) {
        setIsRunning(false);
        setLogMessage('Python executed, but no robot events were recorded.');
        return;
      }

      const events = JSON.parse(markerLine.replace('__ROBOT_EVENTS__:', '')) as RobotTraceEvent[];
      if (events.length === 0) {
        setIsRunning(false);
        setLogMessage('Robot stayed at (0, 0). Try calling move_right() inside your loop!');
        return;
      }
      replayEvents(events, 0);
    } catch (err: unknown) {
      setIsCompiling(false);
      setIsRunning(false);
      setPyError((err as Error).message);
    }
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <div className="p-3 sm:p-4 bg-surface-panel-alt rounded-xl border border-surface-border space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-code text-led-cyan uppercase font-bold tracking-wider">
          <Bot className="w-4 h-4 shrink-0" />
          <span>CodeRobotSim — Warehouse Loops & Queues</span>
        </div>
        <span className="text-[10px] font-code text-text-muted">
          P1 Control Flow Micro-World
        </span>
      </div>

      {/* Grid Floor & Container Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Column (8 cols): Warehouse Floor */}
        <div className="lg:col-span-8 p-3 bg-surface-desktop rounded-xl border border-surface-border space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] font-code text-text-muted uppercase">
            <span>Aisle Grid (Aisle 0 & 1)</span>
            <span>Break on Obstacle • Continue on Empty</span>
          </div>

          <div className="overflow-x-auto pb-1">
            <div className="grid grid-cols-6 gap-2 pt-1 min-w-[440px]">
            {gridCells.slice(0, 12).map((cell, idx) => {
              const isRobotHere = robotPos.x === cell.x && robotPos.y === cell.y;

              return (
                <div
                  key={idx}
                  className={`h-20 p-1.5 rounded-xl border flex flex-col items-center justify-between transition-all ${
                    isRobotHere
                      ? 'border-led-cyan bg-led-cyan/15 ring-2 ring-led-cyan/40 scale-105 shadow-md'
                      : cell.type === 'obstacle'
                      ? 'border-led-amber/50 bg-led-amber/10'
                      : cell.type === 'shelf'
                      ? 'border-surface-border bg-surface-panel'
                      : 'border-surface-border/50 bg-surface-desktop/50'
                  }`}
                >
                  <span className="text-[9px] font-code text-text-muted">
                    ({cell.x}, {cell.y})
                  </span>

                  {isRobotHere ? (
                    <Bot className="w-6 h-6 text-led-cyan animate-bounce" />
                  ) : cell.type === 'obstacle' ? (
                    <Ban className="w-5 h-5 text-led-amber" />
                  ) : cell.type === 'shelf' ? (
                    <div className="text-[11px] font-code font-bold text-text-primary text-center">
                      {cell.item}
                    </div>
                  ) : (
                    <span className="text-[9px] font-code text-text-muted italic">empty</span>
                  )}

                  <span className="text-[8px] font-code text-text-muted uppercase">
                    {cell.type}
                  </span>
                </div>
              );
            })}
            </div>
          </div>

          {/* Telemetry Log */}
          <div className="p-2.5 rounded-lg bg-surface-panel border border-surface-border text-xs font-code text-text-primary flex items-center gap-2">
            <ArrowRight className="w-3.5 h-3.5 text-led-cyan shrink-0" />
            <span>{logMessage}</span>
          </div>
        </div>

        {/* Right Column (4 cols): Basket Container (Stack vs Queue) */}
        <div className="lg:col-span-4 p-3 bg-surface-desktop rounded-xl border border-surface-border space-y-3 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-code font-bold text-text-primary">
              <span className="flex items-center gap-1.5">
                <PackageCheck className="w-4 h-4 text-led-emerald" />
                <span>Robot Basket</span>
              </span>
              <span className="text-text-muted">Max: 3</span>
            </div>

            {/* Container type toggle */}
            <div className="flex gap-1 p-0.5 bg-surface-panel rounded-lg border border-surface-border">
              <button
                onClick={() => setContainerType('stack')}
                className={`flex-1 py-1 text-[10px] font-code rounded ${
                  containerType === 'stack'
                    ? 'bg-led-cyan text-text-inverse font-bold'
                    : 'text-text-muted hover:text-text-primary'
                }`}
              >
                Stack (LIFO Tote)
              </button>
              <button
                onClick={() => setContainerType('queue')}
                className={`flex-1 py-1 text-[10px] font-code rounded ${
                  containerType === 'queue'
                    ? 'bg-led-cyan text-text-inverse font-bold'
                    : 'text-text-muted hover:text-text-primary'
                }`}
              >
                Queue (FIFO Belt)
              </button>
            </div>

            {/* Items inside basket */}
            <div className="min-h-[120px] p-2 bg-surface-panel rounded-lg border border-surface-border flex flex-col-reverse justify-start gap-1.5">
              {basket.length === 0 ? (
                <div className="h-full flex items-center justify-center text-xs font-code text-text-muted italic py-6">
                  (Cart is empty)
                </div>
              ) : (
                basket.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-1.5 rounded bg-surface-desktop border border-surface-border text-xs font-code font-semibold text-led-emerald flex items-center justify-between"
                  >
                    <span>{item}</span>
                    <span className="text-[10px] text-text-muted">
                      {containerType === 'stack' ? (idx === basket.length - 1 ? 'TOP' : '') : (idx === 0 ? 'FRONT' : '')}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex gap-2 pt-2">
            <Button
              variant="primary"
              size="sm"
              onClick={handleStartLoop}
              disabled={isRunning || isCompiling}
              className="flex-1 text-xs font-code gap-1.5"
            >
              {isCompiling ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Play className="w-3.5 h-3.5" />
              )}
              <span>{isCompiling ? 'Running Pyodide...' : 'Run Python Loop'}</span>
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={handleReset}
              className="text-xs font-code"
              aria-label="Reset robot"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Interactive Python Robot Script Controller */}
      <div className="p-3 bg-surface-desktop rounded-xl border border-surface-border space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-code font-bold text-led-cyan">
            <Code2 className="w-3.5 h-3.5" />
            <span>Python Controller (`move_right`, `move_down`, `scan`, `pick`)</span>
          </div>
          <span className="text-[10px] font-code text-text-muted">
            Change `break`/`continue` or use `move_down()` to grab Aisle 1 items!
          </span>
        </div>

        <CodeEditor
          value={pythonCode}
          onChange={setPythonCode}
          onRun={handleStartLoop}
          minHeight="165px"
        />

        {pyError && <TracebackDemystifier rawTraceback={pyError} />}
      </div>
    </div>
  );
}
