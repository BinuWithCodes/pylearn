import { useReducedMotion } from '../../hooks/useReducedMotion';
import type { ExplainerFrame, ExplainerElement, ExplainerConnection } from '../../content/explainer-types';

interface ExplainerSvgCanvasProps {
  frame: ExplainerFrame;
}

export function ExplainerSvgCanvas({ frame }: ExplainerSvgCanvasProps) {
  const reduced = useReducedMotion();
  const width = 800;
  const height = 360;

  // Map element coordinates from percentage to SVG pixels
  const getCoords = (elem: ExplainerElement) => {
    return {
      cx: (elem.x / 100) * width,
      cy: (elem.y / 100) * height,
    };
  };

  const elemMap = new Map<string, ExplainerElement>();
  frame.elements.forEach((e) => elemMap.set(e.id, e));

  const getColor = (status?: string) => {
    switch (status) {
      case 'active':
        return 'rgb(var(--led-cyan))';
      case 'success':
        return 'rgb(var(--led-emerald))';
      case 'warning':
      case 'error':
        return 'rgb(var(--led-amber))';
      default:
        return 'rgb(var(--text-muted))';
    }
  };

  return (
    <div className="relative w-full overflow-hidden bg-surface-desktop border border-surface-border rounded-xl">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto max-h-[360px] select-none"
      >
        <defs>
          <filter id="glow-cyan" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          <marker
            id="arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#94A3B8" />
          </marker>
        </defs>

        {/* 1. Connections */}
        {frame.connections.map((conn: ExplainerConnection) => {
          const fromElem = elemMap.get(conn.from);
          const toElem = elemMap.get(conn.to);
          if (!fromElem || !toElem) return null;

          const p1 = getCoords(fromElem);
          const p2 = getCoords(toElem);
          const midX = (p1.cx + p2.cx) / 2;
          const midY = (p1.cy + p2.cy) / 2 - 12;

          const strokeColor =
            conn.pulseColor === 'emerald'
              ? 'rgb(var(--led-emerald))'
              : conn.pulseColor === 'amber'
              ? 'rgb(var(--led-amber))'
              : 'rgb(var(--led-cyan))';

          return (
            <g key={conn.id}>
              <line
                x1={p1.cx}
                y1={p1.cy}
                x2={p2.cx}
                y2={p2.cy}
                stroke={strokeColor}
                strokeWidth={conn.animated ? '2.5' : '1.5'}
                strokeDasharray={conn.dotted ? '4 4' : conn.animated && !reduced ? '8 4' : undefined}
                markerEnd="url(#arrow)"
                className={conn.animated && !reduced ? 'animate-pulse' : undefined}
              />
              {conn.label && (
                <text
                  x={midX}
                  y={midY}
                  fill="rgb(var(--text-secondary))"
                  fontSize="10"
                  fontFamily="monospace"
                  textAnchor="middle"
                  className="bg-surface-desktop px-1"
                >
                  {conn.label}
                </text>
              )}
            </g>
          );
        })}

        {/* 2. Elements */}
        {frame.elements.map((elem) => {
          const { cx, cy } = getCoords(elem);
          const color = getColor(elem.status);
          const isActive = elem.status === 'active' || elem.status === 'success';

          return (
            <g key={elem.id} transform={`translate(${cx}, ${cy})`}>
              {elem.type === 'circle' ? (
                <circle
                  r="34"
                  fill="rgb(var(--surface-panel))"
                  stroke={color}
                  strokeWidth={isActive ? '2.5' : '1.5'}
                  filter={isActive && !reduced ? 'url(#glow-cyan)' : undefined}
                />
              ) : elem.type === 'cylinder' ? (
                <rect
                  x="-45"
                  y="-26"
                  width="90"
                  height="52"
                  rx="14"
                  fill="rgb(var(--surface-panel))"
                  stroke={color}
                  strokeWidth={isActive ? '2.5' : '1.5'}
                />
              ) : (
                <rect
                  x="-55"
                  y="-26"
                  width="110"
                  height="52"
                  rx="8"
                  fill="rgb(var(--surface-panel))"
                  stroke={color}
                  strokeWidth={isActive ? '2.5' : '1.5'}
                />
              )}

              {/* Element Label */}
              <text
                x="0"
                y="-4"
                fill="rgb(var(--text-primary))"
                fontSize="11"
                fontWeight="600"
                fontFamily="sans-serif"
                textAnchor="middle"
              >
                {elem.label}
              </text>

              {/* Element Sublabel */}
              {elem.sublabel && (
                <text
                  x="0"
                  y="12"
                  fill="rgb(var(--text-secondary))"
                  fontSize="9"
                  fontFamily="monospace"
                  textAnchor="middle"
                >
                  {elem.sublabel}
                </text>
              )}

              {/* Status Badge */}
              {elem.badge && (
                <g transform="translate(0, -32)">
                  <rect
                    x="-32"
                    y="-8"
                    width="64"
                    height="16"
                    rx="8"
                    fill={color}
                    opacity="0.9"
                  />
                  <text
                    x="0"
                    y="3"
                    fill="rgb(var(--text-inverse))"
                    fontSize="8"
                    fontWeight="700"
                    fontFamily="monospace"
                    textAnchor="middle"
                  >
                    {elem.badge}
                  </text>
                </g>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
