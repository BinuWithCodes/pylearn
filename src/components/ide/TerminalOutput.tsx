import { Terminal, Trash2 } from 'lucide-react';
import { Button } from '../ui';

export interface TerminalOutputProps {
  stdout: string;
  stderr: string;
  executionTimeMs?: number;
  onClear?: () => void;
  className?: string;
}

export function TerminalOutput({
  stdout,
  stderr,
  executionTimeMs,
  onClear,
  className = '',
}: TerminalOutputProps) {
  const hasOutput = stdout.length > 0 || stderr.length > 0;

  return (
    <div className={`flex flex-col h-full bg-surface-desktop border border-surface-border rounded-xl overflow-hidden font-code text-xs ${className}`}>
      {/* Terminal Titlebar */}
      <div className="h-8 bg-surface-panel-alt px-3 flex items-center justify-between border-b border-surface-border shrink-0 select-none">
        <div className="flex items-center gap-1.5 text-text-muted text-[11px]">
          <Terminal className="w-3.5 h-3.5 text-led-cyan" />
          <span>stdout & stderr</span>
        </div>

        <div className="flex items-center gap-2">
          {executionTimeMs !== undefined && (
            <span className="text-[10px] text-text-muted">
              {executionTimeMs}ms
            </span>
          )}
          {onClear && hasOutput && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClear}
              icon={<Trash2 className="w-3 h-3 text-text-muted hover:text-text-primary" />}
              className="p-1 h-6"
            >
              <span className="sr-only">Clear</span>
            </Button>
          )}
        </div>
      </div>

      {/* Terminal Content Body */}
      <div className="flex-1 p-3 overflow-y-auto leading-relaxed select-text space-y-1">
        {!hasOutput && (
          <div className="text-text-muted italic text-[11px] select-none py-2">
            Click Run (Ctrl+↵) to execute your Python code...
          </div>
        )}

        {stdout && (
          <pre className="text-text-primary whitespace-pre-wrap break-all">
            {stdout}
          </pre>
        )}

        {stderr && (
          <pre className="text-led-amber whitespace-pre-wrap break-all border-l-2 border-led-amber pl-2 my-1">
            {stderr}
          </pre>
        )}
      </div>
    </div>
  );
}
