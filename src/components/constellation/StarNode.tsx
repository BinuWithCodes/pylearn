import { memo } from 'react';
import type { PositionedNode } from './layout-algorithm';
import { useLanguage } from '../../i18n';

interface StarNodeProps {
  positionedNode: PositionedNode;
  isMastered: boolean;
  isInProgress: boolean;
  isFrontierUnlocked?: boolean;
  isSelected: boolean;
  onClick: () => void;
}

export const StarNode = memo(function StarNode({
  positionedNode,
  isMastered,
  isInProgress,
  isFrontierUnlocked,
  isSelected,
  onClick,
}: StarNodeProps) {
  const { t } = useLanguage();
  const { node, x, y } = positionedNode;

  let coreColor = 'rgb(var(--surface-panel-hover))';
  let ringColor = 'var(--surface-border-hover)';
  let glowColor = 'transparent';

  const isNodeUnlocked = node.status === 'unlocked';
  const isActiveFrontier = isFrontierUnlocked ?? isNodeUnlocked;

  if (isMastered) {
    coreColor = 'rgb(var(--led-emerald))';
    ringColor = 'rgb(var(--led-emerald))';
    glowColor = 'var(--led-emerald-glow)';
  } else if (isInProgress) {
    coreColor = 'rgb(var(--led-amber))';
    ringColor = 'rgb(var(--led-amber))';
    glowColor = 'var(--led-amber-glow)';
  } else if (isActiveFrontier) {
    coreColor = 'rgb(var(--brand-copper))';
    ringColor = 'rgb(var(--brand-copper))';
    glowColor = 'var(--brand-copper-glow)';
  } else if (isNodeUnlocked) {
    coreColor = 'rgb(var(--surface-panel-alt))';
    ringColor = 'rgb(var(--led-cyan))';
  }

  const radius = isSelected ? 9 : 7;

  return (
    <g
      transform={`translate(${x}, ${y})`}
      onClick={onClick}
      className="cursor-pointer group"
      tabIndex={0}
      role="button"
      aria-label={`${t(node.title)} - ${node.phase}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
    >
      {glowColor !== 'transparent' && (
        <circle
          r={radius + 7}
          fill="none"
          stroke={glowColor}
          strokeWidth="3"
          className="animate-pulse opacity-70"
        />
      )}

      {isSelected && (
        <circle
          r={radius + 5}
          fill="none"
          stroke="rgb(var(--text-primary))"
          strokeWidth="1.5"
          strokeDasharray="3 3"
        />
      )}

      <circle
        r={radius}
        fill={coreColor}
        stroke={ringColor}
        strokeWidth="2"
        className="transition-transform group-hover:scale-125 duration-fast"
      />

      <circle r="2.5" fill="rgb(var(--surface-desktop))" />

      <text
        y={radius + 14}
        textAnchor="middle"
        className={`
          text-[10px] font-ui pointer-events-none select-none transition-opacity
          ${isSelected || isActiveFrontier || isMastered ? 'fill-text-primary opacity-100' : 'fill-text-muted opacity-0 group-hover:opacity-100'}
        `}
      >
        {t(node.title)}
      </text>
    </g>
  );
});
