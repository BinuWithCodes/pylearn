import { SlidersHorizontal, Sparkles } from 'lucide-react';
import { useLanguage } from '../../../i18n';
import type { PokeVariation } from '../../../content/sim-types';

interface PokeControlsProps {
  variations: PokeVariation[];
  activeVariationId: string;
  onSelectVariation: (variation: PokeVariation) => void;
}

export function PokeControls({
  variations,
  activeVariationId,
  onSelectVariation,
}: PokeControlsProps) {
  const { t } = useLanguage();
  const activeVar = variations.find((v) => v.id === activeVariationId) || variations[0];

  return (
    <div className="p-3 bg-surface-panel-alt rounded-xl border border-surface-border space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-code text-led-cyan uppercase font-semibold">
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span>Poke: Live Variations</span>
        </div>
        <span className="text-[10px] font-code text-text-muted">
          Select a variation to re-trace heap memory
        </span>
      </div>

      {/* Variation buttons */}
      <div className="flex flex-wrap gap-2">
        {variations.map((v) => {
          const isActive = v.id === activeVar?.id;

          return (
            <button
              key={v.id}
              onClick={() => onSelectVariation(v)}
              className={`px-3 py-1.5 rounded-lg border text-xs font-code transition-all ${
                isActive
                  ? 'bg-led-cyan/15 border-led-cyan text-led-cyan font-bold shadow-sm'
                  : 'bg-surface-desktop border-surface-border text-text-secondary hover:text-text-primary hover:border-surface-borderHover'
              }`}
            >
              {t(v.label)}
            </button>
          );
        })}
      </div>

      {/* Active variation description */}
      {activeVar && (
        <div className="p-2.5 rounded-lg bg-surface-desktop border border-surface-border flex items-start gap-2">
          <Sparkles className="w-3.5 h-3.5 text-led-cyan shrink-0 mt-0.5" />
          <p className="text-xs text-text-secondary leading-relaxed">
            {t(activeVar.explanation)}
          </p>
        </div>
      )}
    </div>
  );
}
