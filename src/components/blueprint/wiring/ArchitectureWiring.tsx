import { useState, useCallback } from 'react';
import { RotateCcw, Check, Sparkles, X } from 'lucide-react';
import { useLanguage } from '../../../i18n';
import { Button } from '../../ui';
import { PipelineBlock } from './PipelineBlock';
import type { ArchitectureWiringProps } from '../types';
import type { WiringConnection } from '../../../content/types';

export function ArchitectureWiring({
  prompt,
  blocks,
  correctConnections,
  onSuccess,
  onAttemptFail,
}: ArchitectureWiringProps) {
  const { t } = useLanguage();

  const [connections, setConnections] = useState<WiringConnection[]>([]);
  const [selectedSourceId, setSelectedSourceId] = useState<string | null>(null);
  const [evaluated, setEvaluated] = useState<boolean | null>(null);

  const handleSelectSource = useCallback((id: string) => {
    setSelectedSourceId((prev) => (prev === id ? null : id));
    setEvaluated(null);
  }, []);

  const handleConnectTarget = useCallback((targetId: string) => {
    if (!selectedSourceId || selectedSourceId === targetId) return;

    // Check if connection already exists
    const exists = connections.some((c) => c.from === selectedSourceId && c.to === targetId);
    if (!exists) {
      setConnections((prev) => [...prev, { from: selectedSourceId, to: targetId }]);
    }
    setSelectedSourceId(null);
    setEvaluated(null);
  }, [selectedSourceId, connections]);

  const handleRemoveConnection = useCallback((index: number) => {
    setConnections((prev) => prev.filter((_, i) => i !== index));
    setEvaluated(null);
  }, []);

  const handleReset = useCallback(() => {
    setConnections([]);
    setSelectedSourceId(null);
    setEvaluated(null);
  }, []);

  const handleCheck = useCallback(() => {
    // Check if every required connection is present
    const allRequiredPresent = correctConnections.every((req) =>
      connections.some((c) => c.from === req.from && c.to === req.to)
    );
    const noExtraConnections = connections.length === correctConnections.length;

    const passed = allRequiredPresent && noExtraConnections;
    setEvaluated(passed);

    if (passed) {
      onSuccess();
    } else {
      onAttemptFail();
    }
  }, [connections, correctConnections, onSuccess, onAttemptFail]);

  return (
    <div className="space-y-4">
      {/* Prompt Banner */}
      <div className="p-3.5 rounded-xl bg-surface-panel border border-surface-border">
        <p className="text-xs text-text-primary leading-relaxed font-ui font-medium">
          {t(prompt)}
        </p>
      </div>

      {/* Wiring Canvas: Blocks */}
      <div className="space-y-3 bg-surface-desktop/70 p-4 rounded-xl border border-surface-border">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {blocks.map((block) => (
            <PipelineBlock
              key={block.id}
              block={block}
              isSelectedSource={selectedSourceId === block.id}
              onSelectAsSource={() => handleSelectSource(block.id)}
              onConnectTarget={() => handleConnectTarget(block.id)}
              hasIncomingWire={connections.some((c) => c.to === block.id)}
              hasOutgoingWire={connections.some((c) => c.from === block.id)}
            />
          ))}
        </div>

        {/* Established Wires List */}
        <div className="pt-3 border-t border-surface-border/60">
          <div className="text-[10px] font-code uppercase text-text-muted mb-2 tracking-wider">
            Connected Pipes ({connections.length} / {correctConnections.length})
          </div>
          {connections.length === 0 ? (
            <p className="text-xs text-text-muted italic font-ui">
              Click an output arrow on the right, then an input dot on the left to wire components together.
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {connections.map((c, idx) => (
                <div
                  key={`${c.from}->${c.to}`}
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface-panel border border-surface-border text-xs font-code text-led-cyan"
                >
                  <span>{c.from}</span>
                  <span className="text-text-muted">→</span>
                  <span>{c.to}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveConnection(idx)}
                    className="ml-1 text-text-muted hover:text-led-amber"
                    title="Remove pipe"
                    aria-label="Remove connection"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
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
          Reset Wires
        </Button>

        <Button
          type="button"
          variant={evaluated === true ? 'primary' : 'secondary'}
          size="md"
          icon={evaluated === true ? <Sparkles className="w-4 h-4" /> : <Check className="w-4 h-4" />}
          onClick={handleCheck}
        >
          {evaluated === true ? 'Pipeline Verified' : 'Verify Pipeline'}
        </Button>
      </div>
    </div>
  );
}
