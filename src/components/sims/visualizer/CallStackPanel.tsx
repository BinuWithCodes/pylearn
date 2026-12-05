import { Layers, ArrowRight } from 'lucide-react';
import type { CallStackFrame } from '../../../runtime/sim-types';

interface CallStackPanelProps {
  callStack: CallStackFrame[];
}

export function CallStackPanel({ callStack }: CallStackPanelProps) {
  if (!callStack || callStack.length === 0) {
    return (
      <div className="p-4 bg-surface-panel-alt rounded-xl border border-surface-border text-center text-xs text-text-muted font-code">
        No active stack frame
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-xs font-code text-led-cyan uppercase tracking-wider font-semibold">
        <Layers className="w-3.5 h-3.5" />
        <span>Call Stack & Scope ({callStack.length})</span>
      </div>

      <div className="space-y-2.5">
        {callStack.map((frame, idx) => {
          const varEntries = Object.entries(frame.variables || {});
          const isTop = idx === 0;

          return (
            <div
              key={frame.id || idx}
              className={`p-3 rounded-xl border transition-all ${
                isTop
                  ? 'bg-surface-panel-alt border-led-cyan/40 shadow-sm shadow-led-cyan/5'
                  : 'bg-surface-desktop/60 border-surface-border opacity-75'
              }`}
            >
              {/* Frame header */}
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-code font-bold text-text-primary">
                    {frame.funcName === '<module>' ? 'Global (Module)' : `${frame.funcName}()`}
                  </span>
                  {isTop && (
                    <span className="text-[10px] font-code px-1.5 py-0.2 rounded bg-led-cyan/15 text-led-cyan border border-led-cyan/30">
                      Active
                    </span>
                  )}
                </div>
                <span className="text-[10px] font-code text-text-muted">
                  Line {frame.line}
                </span>
              </div>

              {/* Local variables list */}
              {varEntries.length === 0 ? (
                <div className="text-[11px] font-code text-text-muted italic py-1">
                  (No local variables)
                </div>
              ) : (
                <div className="space-y-1.5">
                  {varEntries.map(([name, v]) => (
                    <div
                      key={name}
                      className={`flex items-center justify-between p-1.5 rounded-lg border text-xs font-code transition-colors ${
                        v.changed
                          ? 'bg-led-amber/10 border-led-amber/40 text-text-primary'
                          : 'bg-surface-desktop border-surface-border text-text-secondary'
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        <span className="font-semibold text-text-primary">{name}</span>
                        <span className="text-[10px] text-text-muted">({v.type})</span>
                        {v.changed && (
                          <span className="text-[9px] px-1 rounded bg-led-amber/20 text-led-amber uppercase font-bold">
                            mod
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1 text-right">
                        {v.isPointer ? (
                          <div className="flex items-center gap-1 text-led-cyan">
                            <span className="text-[10px] text-text-muted">ptr</span>
                            <ArrowRight className="w-3 h-3" />
                            <span className="font-bold">#{v.targetHeapId}</span>
                          </div>
                        ) : (
                          <span className="text-text-primary truncate max-w-[140px]" title={v.repr}>
                            {v.repr}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
