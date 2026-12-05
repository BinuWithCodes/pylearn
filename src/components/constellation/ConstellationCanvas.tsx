import { useRef, useState, useCallback, type MouseEvent, type WheelEvent } from 'react';
import { StarNode } from './StarNode';
import type { PositionedNode, EdgeConnection } from './layout-algorithm';
import { curriculumMap } from '../../content/curriculum-map';
import { useLanguage } from '../../i18n';

interface ConstellationCanvasProps {
  nodes: PositionedNode[];
  edges: EdgeConnection[];
  selectedNodeId: string | null;
  onSelectNode: (nodeId: string) => void;
  masteredNodeIds: Set<string>;
  inProgressNodeIds: Set<string>;
  unlockedNodeIds?: Set<string>;
  zoom: number;
  pan: { x: number; y: number };
  onPanChange: (pan: { x: number; y: number }) => void;
  onZoomChange: (zoom: number) => void;
}

export function ConstellationCanvas({
  nodes,
  edges,
  selectedNodeId,
  onSelectNode,
  masteredNodeIds,
  inProgressNodeIds,
  unlockedNodeIds,
  zoom,
  pan,
  onPanChange,
  onZoomChange,
}: ConstellationCanvasProps) {
  const { t } = useLanguage();
  const svgRef = useRef<SVGSVGElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const handleMouseDown = useCallback((e: MouseEvent<SVGSVGElement>) => {
    // Only drag with left click on background
    if (e.button === 0) {
      setIsDragging(true);
      setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
    }
  }, [pan]);

  const handleMouseMove = useCallback((e: MouseEvent<SVGSVGElement>) => {
    if (isDragging) {
      onPanChange({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      });
    }
  }, [isDragging, dragStart, onPanChange]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleWheel = useCallback((e: WheelEvent<SVGSVGElement>) => {
    e.preventDefault();
    const zoomFactor = e.deltaY < 0 ? 1.1 : 0.9;
    const newZoom = Math.min(Math.max(zoom * zoomFactor, 0.4), 2.5);
    onZoomChange(newZoom);
  }, [zoom, onZoomChange]);

  // Phase Cluster Labels
  const phaseLabels = curriculumMap.phases.map((phase, idx) => ({
    title: t(phase.title),
    x: idx * 450 + 150,
    y: 180,
    id: phase.id,
  }));

  return (
    <div className="relative w-full h-full overflow-hidden bg-surface-desktop select-none">
      {/* Background Starfield Grid Pattern */}
      <svg
        ref={svgRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={handleWheel}
      >
        <defs>
          <pattern id="celestial-grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <circle cx="30" cy="30" r="0.8" fill="rgba(148, 163, 184, 0.15)" />
            <line x1="0" y1="30" x2="60" y2="30" stroke="rgba(148, 163, 184, 0.04)" />
            <line x1="30" y1="0" x2="30" y2="60" stroke="rgba(148, 163, 184, 0.04)" />
          </pattern>

          {/* Glowing Unlock Beam Gradient */}
          <linearGradient id="beam-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#34D399" stopOpacity="0.8" />
          </linearGradient>
        </defs>

        <rect width="100%" height="100%" fill="url(#celestial-grid)" />

        {/* Scaled & Translated Cosmic Scene */}
        <g transform={`translate(${pan.x}, ${pan.y}) scale(${zoom})`}>
          {/* Phase Cluster Header Titles */}
          {phaseLabels.map((lbl) => (
            <g key={lbl.id} transform={`translate(${lbl.x}, ${lbl.y})`}>
              <text
                textAnchor="middle"
                className="text-[14px] font-code font-bold fill-led-cyan/80 tracking-wider uppercase"
              >
                {lbl.id}
              </text>
              <text
                y="18"
                textAnchor="middle"
                className="text-[11px] font-ui fill-text-muted max-w-[200px]"
              >
                {lbl.title}
              </text>
              <circle r="4" cy="-14" fill="#38BDF8" opacity="0.6" />
            </g>
          ))}

          {/* Prerequisite Unlock Beams */}
          {edges.map((edge) => {
            const isSourceMastered = masteredNodeIds.has(edge.fromNodeId);
            const isBeamActive = isSourceMastered || inProgressNodeIds.has(edge.fromNodeId);

            return (
              <line
                key={`${edge.fromNodeId}->${edge.toNodeId}`}
                x1={edge.fromX}
                y1={edge.fromY}
                x2={edge.toX}
                y2={edge.toY}
                stroke={isBeamActive ? 'url(#beam-gradient)' : 'rgba(51, 65, 85, 0.4)'}
                strokeWidth={isBeamActive ? '2' : '1'}
                strokeDasharray={isBeamActive ? '4 2' : '2 2'}
                className={isBeamActive ? 'animate-pulse' : ''}
              />
            );
          })}

          {/* Star Nodes */}
          {nodes.map((pNode) => (
            <StarNode
              key={pNode.node.id}
              positionedNode={pNode}
              isMastered={masteredNodeIds.has(pNode.node.id)}
              isInProgress={inProgressNodeIds.has(pNode.node.id)}
              isFrontierUnlocked={unlockedNodeIds ? unlockedNodeIds.has(pNode.node.id) : pNode.node.status === 'unlocked'}
              isSelected={selectedNodeId === pNode.node.id}
              onClick={() => onSelectNode(pNode.node.id)}
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
