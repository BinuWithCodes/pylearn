import { Eye, HelpCircle, SlidersHorizontal, Bug, Hammer } from 'lucide-react';
import type { SimMode } from '../../../content/sim-types';

interface SimModeBarProps {
  activeMode: SimMode;
  onSelectMode: (mode: SimMode) => void;
  availableModes?: SimMode[];
}

export function SimModeBar({
  activeMode,
  onSelectMode,
  availableModes = ['watch', 'predict', 'poke', 'break', 'build'],
}: SimModeBarProps) {
  const modes: { id: SimMode; label: string; icon: typeof Eye; desc: string }[] = [
    { id: 'watch', label: 'Watch', icon: Eye, desc: 'Step-through & scrub' },
    { id: 'predict', label: 'Predict', icon: HelpCircle, desc: 'Pause & predict outcome' },
    { id: 'poke', label: 'Poke', icon: SlidersHorizontal, desc: 'Change values & re-run' },
    { id: 'break', label: 'Break it', icon: Bug, desc: 'Inspect & debug defects' },
    { id: 'build', label: 'Build it', icon: Hammer, desc: 'Code to reach goal state' },
  ];

  const filtered = modes.filter((m) => availableModes.includes(m.id));

  return (
    <div className="flex flex-wrap items-center gap-1.5 p-1 bg-surface-desktop border border-surface-border rounded-xl">
      {filtered.map((m) => {
        const Icon = m.icon;
        const isActive = activeMode === m.id;

        return (
          <button
            key={m.id}
            onClick={() => onSelectMode(m.id)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-code transition-all ${
              isActive
                ? 'bg-led-cyan text-text-inverse font-bold shadow-sm shadow-led-cyan/20'
                : 'text-text-secondary hover:text-text-primary hover:bg-surface-panel-alt'
            }`}
            title={m.desc}
          >
            <Icon className="w-3.5 h-3.5" />
            <span>{m.label}</span>
          </button>
        );
      })}
    </div>
  );
}
