import { ChevronLeft, ChevronRight } from 'lucide-react';

interface IndentControlsProps {
  indent: number; // 0, 1, 2
  onChange: (newIndent: number) => void;
  disabled?: boolean;
}

export function IndentControls({ indent, onChange, disabled = false }: IndentControlsProps) {
  return (
    <div className="flex items-center gap-1 bg-surface-desktop/80 rounded border border-surface-border p-0.5 shrink-0">
      <button
        type="button"
        disabled={disabled || indent <= 0}
        onClick={() => onChange(Math.max(0, indent - 1))}
        className="w-5 h-5 flex items-center justify-center text-text-secondary hover:text-text-primary disabled:opacity-30 disabled:hover:text-text-secondary transition-colors"
        title="Un-indent"
        aria-label="Decrease indentation"
      >
        <ChevronLeft className="w-3.5 h-3.5" />
      </button>

      <span className="text-[10px] font-code px-1 text-text-muted select-none">
        {indent * 4}s
      </span>

      <button
        type="button"
        disabled={disabled || indent >= 2}
        onClick={() => onChange(Math.min(2, indent + 1))}
        className="w-5 h-5 flex items-center justify-center text-text-secondary hover:text-text-primary disabled:opacity-30 disabled:hover:text-text-secondary transition-colors"
        title="Indent"
        aria-label="Increase indentation"
      >
        <ChevronRight className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
