import { Plus, Minus, RotateCcw } from 'lucide-react';

interface ControlsProps {
  zoom: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onReset: () => void;
}

export function Controls({ zoom, onZoomIn, onZoomOut, onReset }: ControlsProps) {
  return (
    <div className="flex items-center gap-1 bg-surface-panel/90 backdrop-blur-md p-1 rounded-xl border border-surface-border shadow-lg">
      <button
        type="button"
        onClick={onZoomOut}
        className="w-7 h-7 rounded-lg flex items-center justify-center text-text-secondary hover:text-text-primary hover:bg-surface-panel-alt transition-colors"
        title="Zoom Out"
        aria-label="Zoom Out"
      >
        <Minus className="w-3.5 h-3.5" />
      </button>

      <span className="text-[11px] font-code px-2 text-text-muted select-none min-w-[42px] text-center">
        {Math.round(zoom * 100)}%
      </span>

      <button
        type="button"
        onClick={onZoomIn}
        className="w-7 h-7 rounded-lg flex items-center justify-center text-text-secondary hover:text-text-primary hover:bg-surface-panel-alt transition-colors"
        title="Zoom In"
        aria-label="Zoom In"
      >
        <Plus className="w-3.5 h-3.5" />
      </button>

      <div className="w-[1px] h-4 bg-surface-border mx-1" />

      <button
        type="button"
        onClick={onReset}
        className="w-7 h-7 rounded-lg flex items-center justify-center text-text-secondary hover:text-text-primary hover:bg-surface-panel-alt transition-colors"
        title="Reset View"
        aria-label="Reset View"
      >
        <RotateCcw className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
