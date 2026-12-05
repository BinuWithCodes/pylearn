import { useState, useCallback } from 'react';
import { RotateCcw, Check, Sparkles } from 'lucide-react';
import { useLanguage } from '../../../i18n';
import { Button } from '../../ui';
import { DraggableLine } from './DraggableLine';
import type { ParsonsPuzzleProps } from '../types';
import type { ParsonsBlock } from '../../../content/types';

export function ParsonsPuzzle({
  prompt,
  scrambledBlocks,
  canonicalOrder,
  requiredIndents,
  onSuccess,
  onAttemptFail,
}: ParsonsPuzzleProps) {
  const { t } = useLanguage();

  const [blocks, setBlocks] = useState<ParsonsBlock[]>(() => [...scrambledBlocks]);
  const [indents, setIndents] = useState<Record<string, number>>(() => {
    const init: Record<string, number> = {};
    scrambledBlocks.forEach((b) => {
      init[b.id] = b.defaultIndent ?? 0;
    });
    return init;
  });

  const [evaluated, setEvaluated] = useState<boolean | null>(null);

  const handleIndentChange = useCallback((id: string, newIndent: number) => {
    setIndents((prev) => ({ ...prev, [id]: newIndent }));
    setEvaluated(null);
  }, []);

  const moveLine = useCallback((fromIndex: number, toIndex: number) => {
    setBlocks((prev) => {
      const next = [...prev];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);
      return next;
    });
    setEvaluated(null);
  }, []);

  const handleReset = useCallback(() => {
    setBlocks([...scrambledBlocks]);
    const init: Record<string, number> = {};
    scrambledBlocks.forEach((b) => {
      init[b.id] = b.defaultIndent ?? 0;
    });
    setIndents(init);
    setEvaluated(null);
  }, [scrambledBlocks]);

  const handleCheck = useCallback(() => {
    // 1. Check order
    const currentOrder = blocks.map((b) => b.id);
    const orderMatches =
      currentOrder.length === canonicalOrder.length &&
      currentOrder.every((id, i) => id === canonicalOrder[i]);

    // 2. Check indentation (if required)
    let indentsMatch = true;
    if (requiredIndents) {
      for (const [id, reqIndent] of Object.entries(requiredIndents)) {
        if ((indents[id] ?? 0) !== reqIndent) {
          indentsMatch = false;
          break;
        }
      }
    }

    const passed = orderMatches && indentsMatch;
    setEvaluated(passed);

    if (passed) {
      onSuccess();
    } else {
      onAttemptFail();
    }
  }, [blocks, canonicalOrder, requiredIndents, indents, onSuccess, onAttemptFail]);

  const hasIndents = Boolean(requiredIndents && Object.keys(requiredIndents).length > 0);

  return (
    <div className="space-y-4">
      {/* Prompt Banner */}
      <div className="p-3.5 rounded-xl bg-surface-panel border border-surface-border">
        <p className="text-xs text-text-primary leading-relaxed font-ui font-medium">
          {t(prompt)}
        </p>
      </div>

      {/* Code Blocks Assembly Area */}
      <div className="space-y-2 bg-surface-desktop/60 p-3 rounded-xl border border-surface-border">
        {blocks.map((block, idx) => (
          <DraggableLine
            key={block.id}
            block={block}
            index={idx}
            total={blocks.length}
            indent={indents[block.id] ?? 0}
            onIndentChange={(newIndent) => handleIndentChange(block.id, newIndent)}
            onMoveUp={() => moveLine(idx, Math.max(0, idx - 1))}
            onMoveDown={() => moveLine(idx, Math.min(blocks.length - 1, idx + 1))}
            hasIndentControl={hasIndents}
            isCorrectPlacement={
              evaluated === null
                ? undefined
                : evaluated === true
                ? true
                : block.id === canonicalOrder[idx]
            }
          />
        ))}
      </div>

      {/* Action Footer */}
      <div className="flex items-center justify-between pt-2">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          icon={<RotateCcw className="w-3.5 h-3.5" />}
          onClick={handleReset}
        >
          Reset
        </Button>

        <Button
          type="button"
          variant={evaluated === true ? 'primary' : 'secondary'}
          size="md"
          icon={evaluated === true ? <Sparkles className="w-4 h-4" /> : <Check className="w-4 h-4" />}
          onClick={handleCheck}
        >
          {evaluated === true ? 'Completed' : 'Check Assembly'}
        </Button>
      </div>
    </div>
  );
}
