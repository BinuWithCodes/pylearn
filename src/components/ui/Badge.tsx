import type { Rank } from '../../storage/adapter';
import { useLanguage } from '../../i18n';
import { ui } from '../../i18n/strings/ui';

interface BadgeProps {
  rank: Rank;
}

const rankColors: Record<Rank, string> = {
  intern: 'border-led-cyan/40 bg-led-cyan/10 text-led-cyan',
  junior: 'border-led-cyan/50 bg-led-cyan/15 text-led-cyan',
  sde1: 'border-led-emerald/50 bg-led-emerald/10 text-led-emerald',
  'senior-track': 'border-brand-copper/50 bg-brand-copper/10 text-brand-copper',
  'sde2-ready': 'border-led-violet/50 bg-led-violet/10 text-led-violet',
};

const rankLabels: Record<Rank, keyof typeof ui.ranks> = {
  intern: 'intern',
  junior: 'junior',
  sde1: 'sde1',
  'senior-track': 'seniorTrack',
  'sde2-ready': 'sde2Ready',
};

export function RankBadge({ rank }: BadgeProps) {
  const { t } = useLanguage();

  return (
    <span
      className={`
        inline-flex items-center px-2 py-0.5 rounded-md
        border text-[11px] font-code font-semibold uppercase tracking-wider whitespace-nowrap
        ${rankColors[rank]}
      `}
    >
      {t(ui.ranks[rankLabels[rank]])}
    </span>
  );
}
