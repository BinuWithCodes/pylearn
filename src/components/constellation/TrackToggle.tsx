import { Compass, Swords } from 'lucide-react';
import type { TrackId } from '../../content/types';

interface TrackToggleProps {
  currentTrack: TrackId;
  onChangeTrack: (track: TrackId) => void;
}

export function TrackToggle({ currentTrack, onChangeTrack }: TrackToggleProps) {
  return (
    <div className="flex items-center bg-surface-panel/90 backdrop-blur-md p-1 rounded-xl border border-surface-border shadow-lg max-w-full">
      <button
        type="button"
        onClick={() => onChangeTrack('campaign')}
        className={`
          flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg text-[11px] sm:text-xs font-ui font-semibold transition-colors whitespace-nowrap
          ${currentTrack === 'campaign' ? 'bg-surface-panel-alt text-led-cyan border border-surface-border' : 'text-text-secondary hover:text-text-primary'}
        `}
      >
        <Compass className="w-3.5 h-3.5 shrink-0" />
        <span>Backend Campaign</span>
      </button>

      <button
        type="button"
        onClick={() => onChangeTrack('algorithm-arena')}
        className={`
          flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg text-[11px] sm:text-xs font-ui font-semibold transition-colors whitespace-nowrap
          ${currentTrack === 'algorithm-arena' ? 'bg-surface-panel-alt text-led-violet border border-surface-border' : 'text-text-secondary hover:text-text-primary'}
        `}
      >
        <Swords className="w-3.5 h-3.5 shrink-0" />
        <span>Algorithm Arena</span>
      </button>
    </div>
  );
}
