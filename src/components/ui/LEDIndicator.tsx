type LEDColor = 'cyan' | 'emerald' | 'amber' | 'violet' | 'copper';

interface LEDIndicatorProps {
  color: LEDColor;
  size?: 'sm' | 'md' | 'lg';
  pulse?: boolean;
  label?: string;
}

const colorMap: Record<LEDColor, { dot: string; glow: string }> = {
  cyan: { dot: 'bg-led-cyan', glow: 'shadow-[0_0_8px_var(--led-cyan-glow)]' },
  emerald: { dot: 'bg-led-emerald', glow: 'shadow-[0_0_8px_var(--led-emerald-glow)]' },
  amber: { dot: 'bg-led-amber', glow: 'shadow-[0_0_8px_var(--led-amber-glow)]' },
  violet: { dot: 'bg-led-violet', glow: 'shadow-[0_0_8px_var(--led-violet-glow)]' },
  copper: { dot: 'bg-brand-copper', glow: 'shadow-[0_0_8px_var(--brand-copper-glow)]' },
};

const sizeMap: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'w-2 h-2',
  md: 'w-2.5 h-2.5',
  lg: 'w-3.5 h-3.5',
};

export function LEDIndicator({ color, size = 'md', pulse = false, label }: LEDIndicatorProps) {
  const { dot, glow } = colorMap[color];

  return (
    <span className="inline-flex items-center gap-1.5" aria-label={label}>
      <span
        className={`
          rounded-full ${dot} ${glow} ${sizeMap[size]}
          ${pulse ? 'animate-pulse' : ''}
        `}
      />
      {label && <span className="text-xs text-text-secondary font-ui">{label}</span>}
    </span>
  );
}
