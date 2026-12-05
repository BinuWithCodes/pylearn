import { useState, useMemo, useCallback } from 'react';
import {
  Map as MapIcon,
  ListTree,
  Search,
  CheckCircle2,
  Play,
  Lock,
  Clock,
  ChevronDown,
  ChevronRight,
  Swords,
} from 'lucide-react';
import { ConstellationCanvas } from './ConstellationCanvas';
import { NodeInspector } from './NodeInspector';
import { TrackToggle } from './TrackToggle';
import { Controls } from './Controls';
import { computeCampaignNodePositions, computeArenaNodePositions } from './layout-algorithm';
import { curriculumMap } from '../../content/curriculum-map';
import { useLanguage } from '../../i18n';
import { ui } from '../../i18n/strings/ui';
import type { TrackId, SkillNodeDef } from '../../content/types';
import type { LearnerProfile } from '../../storage/adapter';

interface SkillConstellationProps {
  profile: LearnerProfile;
  onLaunchMission: (nodeId: string) => void;
  onOpenCurriculum?: () => void;
  tourViewMode?: ViewMode;
  onViewModeChange?: () => void;
}

type ViewMode = 'graph' | 'matrix';
type StatusFilter = 'all' | 'ready' | 'mastered' | 'coming-soon';

export function SkillConstellation({
  profile,
  onLaunchMission,
  tourViewMode,
  onViewModeChange,
}: SkillConstellationProps) {
  const { t } = useLanguage();
  const [viewMode, setViewMode] = useState<ViewMode>('graph');
  const effectiveViewMode = tourViewMode ?? viewMode;

  const selectViewMode = (mode: ViewMode) => {
    setViewMode(mode);
    onViewModeChange?.();
  };
  const [currentTrack, setCurrentTrack] = useState<TrackId>('campaign');
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  // Matrix view filters
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [expandedPhases, setExpandedPhases] = useState<Record<string, boolean>>(() => ({
    P0: true,
    P1: true,
    [profile.currentPhase]: true,
  }));

  // Graph Zoom & Pan
  const [zoom, setZoom] = useState(0.85);
  const [pan, setPan] = useState({ x: 50, y: 50 });

  const campaignLayout = useMemo(() => computeCampaignNodePositions(), []);
  const arenaLayout = useMemo(() => computeArenaNodePositions(), []);
  const currentLayout = currentTrack === 'campaign' ? campaignLayout : arenaLayout;

  const masteredNodeIds = useMemo(() => {
    const ids = new Set<string>();
    Object.entries(profile.nodeProgress).forEach(([id, prog]) => {
      if (prog.masteryScore >= 0.85) ids.add(id);
    });
    return ids;
  }, [profile.nodeProgress]);

  const inProgressNodeIds = useMemo(() => {
    const ids = new Set<string>();
    Object.entries(profile.nodeProgress).forEach(([id, prog]) => {
      if (prog.masteryScore > 0 && prog.masteryScore < 0.85) ids.add(id);
    });
    return ids;
  }, [profile.nodeProgress]);

  const unlockedNodeIds = useMemo(() => {
    const ids = new Set<string>();
    currentLayout.nodes.forEach(({ node }) => {
      if (masteredNodeIds.has(node.id) || inProgressNodeIds.has(node.id)) {
        ids.add(node.id);
        return;
      }
      if (node.status === 'unlocked') {
        const prereqsMet =
          node.prerequisites.length === 0 ||
          node.prerequisites.every((pid) => masteredNodeIds.has(pid));
        if (prereqsMet) ids.add(node.id);
      }
    });
    return ids;
  }, [currentLayout.nodes, masteredNodeIds, inProgressNodeIds]);

  const selectedNode: SkillNodeDef | null = useMemo(() => {
    if (!selectedNodeId) return null;
    return currentLayout.nodes.find((n) => n.node.id === selectedNodeId)?.node ?? null;
  }, [selectedNodeId, currentLayout.nodes]);

  const handleResetView = useCallback(() => {
    setZoom(0.85);
    setPan({ x: 50, y: 50 });
  }, []);

  const matchesNodeFilter = useCallback(
    (node: SkillNodeDef) => {
      const q = searchQuery.trim().toLowerCase();
      if (q) {
        const hay = `${node.id} ${node.phase} ${node.title.en} ${node.title.ta} ${node.kadaiTieIn} ${node.tags.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      const isMastered = masteredNodeIds.has(node.id);
      if (statusFilter === 'mastered') return isMastered;
      if (statusFilter === 'ready') return node.status === 'unlocked' && !isMastered;
      if (statusFilter === 'coming-soon') return node.status === 'coming-soon';
      return true;
    },
    [searchQuery, statusFilter, masteredNodeIds]
  );

  return (
    <div
      data-tour-target="tour-constellation-stage"
      className="flex flex-col h-[calc(100dvh-8.25rem)] sm:h-[calc(100dvh-7.5rem)] min-h-[420px] sm:min-h-[540px] rounded-lg overflow-hidden border border-surface-border bg-surface-panel"
    >
      {/* Unified Header Toolbar */}
      <div
        data-tour-target="tour-constellation-toolbar"
        className="px-3 sm:px-4 py-2.5 border-b border-surface-border bg-surface-panel-alt/60 flex flex-wrap items-center justify-between gap-2 shrink-0"
      >
        <div className="flex flex-wrap items-center gap-2">
          {/* Graph vs Matrix Switch */}
          <div className="inline-flex rounded-md p-0.5 bg-surface-desktop border border-surface-border">
            <button
              type="button"
              onClick={() => selectViewMode('graph')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-code transition-colors ${
                effectiveViewMode === 'graph'
                  ? 'bg-brand-copper text-white font-semibold'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              <MapIcon className="w-3.5 h-3.5" />
              <span>Star Map</span>
            </button>
            <button
              type="button"
              onClick={() => selectViewMode('matrix')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-code transition-colors ${
                effectiveViewMode === 'matrix'
                  ? 'bg-brand-copper text-white font-semibold'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              <ListTree className="w-3.5 h-3.5" />
              <span>Phase Matrix ({curriculumMap.totalNodes + curriculumMap.totalArenaNodes})</span>
            </button>
          </div>

          <TrackToggle
            currentTrack={currentTrack}
            onChangeTrack={(tr) => {
              setCurrentTrack(tr);
              setSelectedNodeId(null);
              handleResetView();
            }}
          />
        </div>

        {effectiveViewMode === 'graph' ? (
          <Controls
            zoom={zoom}
            onZoomIn={() => setZoom((z) => Math.min(z * 1.15, 2.5))}
            onZoomOut={() => setZoom((z) => Math.max(z * 0.85, 0.4))}
            onReset={handleResetView}
          />
        ) : (
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative w-full sm:w-auto">
              <Search className="w-3.5 h-3.5 text-text-muted absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t(ui.curriculum.searchPlaceholder)}
                className="pl-8 pr-3 py-1 rounded-md bg-surface-desktop border border-surface-border text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:border-brand-copper w-full sm:w-64"
              />
            </div>
            <div className="flex flex-wrap items-center gap-1 text-[11px] font-code">
              {(['all', 'ready', 'mastered', 'coming-soon'] as StatusFilter[]).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setStatusFilter(f)}
                  className={`px-2 py-1 rounded border transition-colors ${
                    statusFilter === f
                      ? 'bg-brand-copper/15 border-brand-copper text-brand-copper font-semibold'
                      : 'bg-surface-desktop border-surface-border text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {f === 'all' ? 'All' : f === 'ready' ? 'Ready' : f === 'mastered' ? 'Mastered' : 'Preview'}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Main Content Stage */}
      {effectiveViewMode === 'graph' ? (
        <div className="relative flex-1 min-h-0">
          <ConstellationCanvas
            nodes={currentLayout.nodes}
            edges={currentLayout.edges}
            selectedNodeId={selectedNodeId}
            onSelectNode={(id) => setSelectedNodeId(id)}
            masteredNodeIds={masteredNodeIds}
            inProgressNodeIds={inProgressNodeIds}
            unlockedNodeIds={unlockedNodeIds}
            zoom={zoom}
            pan={pan}
            onPanChange={setPan}
            onZoomChange={setZoom}
          />
          <NodeInspector
            node={selectedNode}
            isMastered={selectedNodeId ? masteredNodeIds.has(selectedNodeId) : false}
            isInProgress={selectedNodeId ? inProgressNodeIds.has(selectedNodeId) : false}
            isFrontierUnlocked={selectedNodeId ? unlockedNodeIds.has(selectedNodeId) : false}
            onLaunch={onLaunchMission}
            onClose={() => setSelectedNodeId(null)}
          />
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-surface-desktop/60">
          {currentTrack === 'campaign'
            ? curriculumMap.phases.map((phase) => {
                const filteredNodes = phase.nodes.filter(matchesNodeFilter);
                if (filteredNodes.length === 0 && (searchQuery || statusFilter !== 'all')) return null;
                const isExpanded = !!expandedPhases[phase.id] || !!searchQuery;
                const masteredCount = phase.nodes.filter((n) => masteredNodeIds.has(n.id)).length;

                return (
                  <div
                    key={phase.id}
                    className="bg-surface-panel border border-surface-border rounded-lg overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedPhases((prev) => ({ ...prev, [phase.id]: !prev[phase.id] }))
                      }
                      className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-surface-panel-hover/50 transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {isExpanded ? (
                          <ChevronDown className="w-4 h-4 text-text-muted shrink-0" />
                        ) : (
                          <ChevronRight className="w-4 h-4 text-text-muted shrink-0" />
                        )}
                        <span className="px-2 py-0.5 rounded bg-brand-copper/15 border border-brand-copper/30 text-brand-copper font-code text-xs font-bold shrink-0">
                          {phase.id}
                        </span>
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-text-primary truncate">
                            {t(phase.title)}
                          </div>
                          <div className="text-[11px] text-text-muted truncate flex items-center gap-2">
                            <span>YoE {phase.targetYoE}</span>
                            <span>•</span>
                            <span className="inline-flex items-center gap-1 text-led-violet">
                              <Swords className="w-3 h-3" />
                              {phase.bossName}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="text-xs font-code text-text-secondary shrink-0">
                        {masteredCount}/{phase.nodes.length} mastered
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="border-t border-surface-border divide-y divide-surface-border/60">
                        {filteredNodes.map((node) => {
                          const mastered = masteredNodeIds.has(node.id);
                          const ready = node.status === 'unlocked';
                          return (
                            <div
                              key={node.id}
                              className="px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-surface-panel-alt/60"
                            >
                              <div className="min-w-0 space-y-0.5">
                                <div className="flex items-center gap-2">
                                  {mastered ? (
                                    <CheckCircle2 className="w-3.5 h-3.5 text-led-emerald shrink-0" />
                                  ) : ready ? (
                                    <Play className="w-3.5 h-3.5 text-brand-copper shrink-0" />
                                  ) : (
                                    <Lock className="w-3.5 h-3.5 text-text-muted shrink-0" />
                                  )}
                                  <span className="text-xs font-semibold text-text-primary">
                                    {t(node.title)}
                                  </span>
                                  <span className="text-[10px] font-code text-text-muted inline-flex items-center gap-1">
                                    <Clock className="w-3 h-3" />
                                    {node.estimatedMinutes}m
                                  </span>
                                </div>
                                <p className="text-[11px] text-text-secondary pl-5 truncate">
                                  {node.kadaiTieIn}
                                </p>
                              </div>

                              <button
                                type="button"
                                onClick={() => onLaunchMission(node.id)}
                                className={`shrink-0 px-3 py-1 rounded text-[11px] font-code transition-colors ${
                                  ready || mastered
                                    ? 'bg-brand-copper text-white hover:brightness-110 font-semibold'
                                    : 'bg-surface-panel-alt border border-surface-border text-text-muted hover:text-text-primary'
                                }`}
                              >
                                {mastered ? 'Review' : ready ? 'Launch' : 'Preview'}
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })
            : curriculumMap.algorithmArena.sections.map((section) => {
                const filteredNodes = section.nodes.filter(matchesNodeFilter);
                return (
                  <div
                    key={section.id}
                    className="bg-surface-panel border border-surface-border rounded-lg overflow-hidden"
                  >
                    <div className="px-4 py-3 bg-surface-panel-alt/50 border-b border-surface-border flex items-center justify-between">
                      <span className="text-xs font-bold text-text-primary">{t(section.title)}</span>
                      <span className="text-[11px] font-code text-text-muted">
                        {filteredNodes.length} problems
                      </span>
                    </div>
                    <div className="divide-y divide-surface-border/60">
                      {filteredNodes.map((node) => (
                        <div
                          key={node.id}
                          className="px-4 py-2.5 flex items-center justify-between gap-3 hover:bg-surface-panel-alt/50"
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-semibold text-text-primary">{t(node.title)}</div>
                            <div className="text-[11px] text-text-muted truncate">{node.kadaiTieIn}</div>
                          </div>
                          <button
                            type="button"
                            onClick={() => onLaunchMission(node.id)}
                            className="px-3 py-1 rounded text-[11px] font-code bg-brand-copper text-white hover:brightness-110 shrink-0"
                          >
                            Solve
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
        </div>
      )}
    </div>
  );
}
