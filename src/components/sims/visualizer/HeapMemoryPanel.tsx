import { Database, Link2 } from 'lucide-react';
import type { HeapValue, CallStackFrame } from '../../../runtime/sim-types';

interface HeapMemoryPanelProps {
  heap: Record<number, HeapValue>;
  callStack?: CallStackFrame[];
}

export function HeapMemoryPanel({ heap, callStack = [] }: HeapMemoryPanelProps) {
  const heapEntries = Object.values(heap || {});

  // Build a reverse index of heapId -> variable names pointing to it
  const heapPointers: Record<number, string[]> = {};
  callStack.forEach((frame) => {
    Object.entries(frame.variables || {}).forEach(([varName, v]) => {
      if (v.isPointer && v.targetHeapId !== undefined) {
        if (!heapPointers[v.targetHeapId]) {
          heapPointers[v.targetHeapId] = [];
        }
        heapPointers[v.targetHeapId].push(varName);
      }
    });
  });

  if (heapEntries.length === 0) {
    return (
      <div className="p-4 bg-surface-panel-alt rounded-xl border border-surface-border text-center text-xs text-text-muted font-code">
        (Heap is empty — no compound objects allocated)
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-code text-led-emerald uppercase tracking-wider font-semibold">
          <Database className="w-3.5 h-3.5" />
          <span>Heap Objects Pool ({heapEntries.length})</span>
        </div>
        <span className="text-[10px] font-code text-text-muted">
          Shared Memory Pointers
        </span>
      </div>

      <div className="space-y-2.5">
        {heapEntries.map((obj) => {
          const pointingVars = heapPointers[obj.id] || [];
          const isAliased = pointingVars.length > 1;

          return (
            <div
              key={obj.id}
              className={`p-3 rounded-xl border transition-all ${
                isAliased
                  ? 'bg-led-amber/5 border-led-amber/40 shadow-sm shadow-led-amber/5'
                  : 'bg-surface-panel-alt border-surface-border'
              }`}
            >
              {/* Header: Object ID, type, and variables referencing it */}
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-code font-bold text-led-cyan">
                    #{obj.id}
                  </span>
                  <span className="text-[10px] font-code px-1.5 py-0.5 rounded bg-surface-desktop border border-surface-border text-text-secondary uppercase">
                    {obj.type}
                  </span>
                  {isAliased && (
                    <span className="text-[9px] font-code px-1.5 py-0.5 rounded bg-led-amber/20 text-led-amber border border-led-amber/30">
                      Shared (Aliased!)
                    </span>
                  )}
                </div>

                {pointingVars.length > 0 && (
                  <div className="flex items-center gap-1">
                    <Link2 className="w-3 h-3 text-text-muted" />
                    <div className="flex flex-wrap gap-1">
                      {pointingVars.map((v) => (
                        <span
                          key={v}
                          className="text-[10px] font-code px-1.5 py-0.2 rounded bg-led-cyan/15 text-led-cyan border border-led-cyan/30 font-semibold"
                        >
                          {v}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Elements display */}
              {obj.elements && obj.elements.length > 0 ? (
                <div className="flex flex-wrap gap-1.5 p-2 bg-surface-desktop rounded-lg border border-surface-border">
                  {obj.elements.map((elem, idx) => (
                    <div
                      key={idx}
                      className="px-2 py-1 rounded bg-surface-panel border border-surface-border text-xs font-code flex items-center gap-1.5"
                    >
                      {elem.key !== undefined && (
                        <span className="text-led-cyan font-semibold">
                          {elem.key}:
                        </span>
                      )}
                      <span className="text-text-primary">{elem.value}</span>
                      {elem.targetHeapId !== undefined && elem.targetHeapId !== null && (
                        <span className="text-[10px] text-led-emerald">
                          → #{elem.targetHeapId}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-2 bg-surface-desktop rounded-lg border border-surface-border text-xs font-code text-text-primary">
                  {obj.repr}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
