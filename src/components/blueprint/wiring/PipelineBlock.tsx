import { Terminal, Server, Database, Cpu, Shield, ArrowRight } from 'lucide-react';
import type { WiringBlock } from '../../../content/types';

interface PipelineBlockProps {
  block: WiringBlock;
  isSelectedSource: boolean;
  onSelectAsSource: () => void;
  onConnectTarget: () => void;
  hasIncomingWire: boolean;
  hasOutgoingWire: boolean;
}

export function PipelineBlock({
  block,
  isSelectedSource,
  onSelectAsSource,
  onConnectTarget,
  hasIncomingWire,
  hasOutgoingWire,
}: PipelineBlockProps) {
  const getIcon = () => {
    switch (block.type) {
      case 'client':
        return <Terminal className="w-4 h-4 text-led-cyan" />;
      case 'gateway':
        return <Server className="w-4 h-4 text-led-cyan" />;
      case 'app':
        return <Cpu className="w-4 h-4 text-led-emerald" />;
      case 'database':
        return <Database className="w-4 h-4 text-led-amber" />;
      default:
        return <Shield className="w-4 h-4 text-led-violet" />;
    }
  };

  return (
    <div
      className={`
        relative flex items-center justify-between gap-3 p-3 rounded-xl border select-none
        bg-surface-panel-alt transition-all duration-fast
        ${isSelectedSource ? 'border-led-cyan shadow-[0_0_12px_rgba(56,189,248,0.4)]' : 'border-surface-border'}
      `}
    >
      {/* Input Pin (Left) */}
      <button
        type="button"
        onClick={onConnectTarget}
        className={`
          w-5 h-5 sm:w-4 sm:h-4 rounded-full border flex items-center justify-center transition-all ml-0 sm:-ml-5 shrink-0
          ${hasIncomingWire ? 'bg-led-emerald border-led-emerald' : 'bg-surface-desktop border-surface-border hover:border-led-cyan'}
        `}
        title="Connect input here"
        aria-label={`Connect wire to ${block.label}`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-surface-panel" />
      </button>

      {/* Block Body */}
      <div className="flex items-center gap-2.5 flex-1 min-w-0">
        <div className="w-7 h-7 rounded-lg bg-surface-desktop flex items-center justify-center shrink-0 border border-surface-border">
          {getIcon()}
        </div>
        <div className="min-w-0">
          <div className="text-xs font-semibold text-text-primary truncate font-ui">
            {block.label}
          </div>
          <div className="text-[10px] font-code text-text-muted uppercase">
            {block.type}
          </div>
        </div>
      </div>

      {/* Output Pin (Right) */}
      <button
        type="button"
        onClick={onSelectAsSource}
        className={`
          w-6 h-6 sm:w-5 sm:h-5 rounded-full border flex items-center justify-center transition-all mr-0 sm:-mr-5 shrink-0
          ${isSelectedSource ? 'bg-led-cyan border-white shadow-[0_0_8px_rgba(56,189,248,0.8)] scale-110' : hasOutgoingWire ? 'bg-led-emerald border-led-emerald' : 'bg-surface-desktop border-surface-border hover:border-led-cyan'}
        `}
        title="Start wire from here"
        aria-label={`Start wire from ${block.label}`}
      >
        <ArrowRight className="w-3 h-3 text-white" />
      </button>
    </div>
  );
}
