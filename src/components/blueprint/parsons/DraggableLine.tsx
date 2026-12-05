import { GripVertical, ArrowUp, ArrowDown } from 'lucide-react';
import { IndentControls } from './IndentControls';
import type { ParsonsBlock } from '../../../content/types';

interface DraggableLineProps {
  block: ParsonsBlock;
  index: number;
  total: number;
  indent: number;
  onIndentChange: (newIndent: number) => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  hasIndentControl: boolean;
  isCorrectPlacement?: boolean;
}

export function DraggableLine({
  block,
  index,
  total,
  indent,
  onIndentChange,
  onMoveUp,
  onMoveDown,
  hasIndentControl,
  isCorrectPlacement,
}: DraggableLineProps) {
  return (
    <div
      className={`
        group relative flex items-center justify-between gap-1.5 sm:gap-3 p-2 sm:p-2.5 rounded-lg border
        bg-surface-panel-alt/90 border-surface-border
        hover:border-led-cyan/50 hover:bg-surface-panel-hover
        transition-colors select-none font-code text-[11px] sm:text-xs
        ${isCorrectPlacement === true ? 'border-led-emerald/60 bg-led-emerald/5' : ''}
        ${isCorrectPlacement === false ? 'border-led-amber/60 bg-led-amber/5' : ''}
      `}
    >
      {/* Left section: drag handle + move buttons + indented code */}
      <div
        className="flex items-center gap-1.5 sm:gap-2 flex-1 min-w-0 pl-[calc(var(--parsons-indent)*12px)] sm:pl-[calc(var(--parsons-indent)*24px)]"
        style={{ '--parsons-indent': indent } as React.CSSProperties}
      >
        {/* Indent Guide Marker */}
        {indent > 0 && (
          <div
            className="hidden sm:block absolute top-0 bottom-0 border-l border-dashed border-led-cyan/30 pointer-events-none"
            style={{ left: `${indent * 24 + 10}px` }}
          />
        )}

        <div className="flex items-center gap-1 text-text-muted group-hover:text-text-secondary shrink-0">
          <GripVertical className="w-4 h-4 cursor-grab active:cursor-grabbing" />
          <div className="flex flex-col sm:flex-row gap-0.5">
            <button
              type="button"
              disabled={index === 0}
              onClick={onMoveUp}
              className="p-0.5 rounded hover:bg-surface-desktop disabled:opacity-20 text-text-muted hover:text-text-primary transition-colors"
              title="Move Up"
              aria-label="Move line up"
            >
              <ArrowUp className="w-3 h-3" />
            </button>
            <button
              type="button"
              disabled={index === total - 1}
              onClick={onMoveDown}
              className="p-0.5 rounded hover:bg-surface-desktop disabled:opacity-20 text-text-muted hover:text-text-primary transition-colors"
              title="Move Down"
              aria-label="Move line down"
            >
              <ArrowDown className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Code Snippet */}
        <span className="text-text-primary font-code tracking-wide truncate">
          {block.code}
        </span>
      </div>

      {/* Right section: Indentation Controls */}
      {hasIndentControl && (
        <IndentControls
          indent={indent}
          onChange={onIndentChange}
        />
      )}
    </div>
  );
}
