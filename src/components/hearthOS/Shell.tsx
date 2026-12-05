import { useState, useCallback, useEffect, useMemo, lazy, Suspense } from 'react';
import { TopTelemetryBar } from './TopTelemetryBar';
import { CommandRail } from './CommandRail';
import { MobileNav } from './MobileNav';
import { CommandPalette } from './CommandPalette';
import { Dashboard } from '../dashboard/Dashboard';
import { IdhuEnnaDrawer } from '../common/IdhuEnnaDrawer';
import type { CrisisModeType } from '../workmodes/CrisisEncounterModal';
import { useStorage } from '../../hooks/useStorage';
import { useLanguage } from '../../i18n';
import { ui } from '../../i18n/strings/ui';
import type { WorkspaceView } from './types';
import type { TourStop, TourSubTab } from '../onboarding/tour-stops';
import { curriculumMap } from '../../content/curriculum-map';
import { fsrsEngine } from '../../engine/fsrs';
import { applyDailyStreak, rankFromXP } from '../../engine/gamification/profile-progression';

const SettingsPanel = lazy(() =>
  import('../settings/SettingsPanel').then((m) => ({ default: m.SettingsPanel }))
);
const SkillConstellation = lazy(() =>
  import('../constellation/SkillConstellation').then((m) => ({ default: m.SkillConstellation }))
);
const DevIdeWindow = lazy(() =>
  import('../ide/DevIdeWindow').then((m) => ({ default: m.DevIdeWindow }))
);
const PySimLab = lazy(() =>
  import('../sims/PySimLab').then((m) => ({ default: m.PySimLab }))
);
const TelemetryConsole = lazy(() =>
  import('../telemetry/TelemetryConsole').then((m) => ({ default: m.TelemetryConsole }))
);
const EvidenceLocker = lazy(() =>
  import('../evidence/EvidenceLocker').then((m) => ({ default: m.EvidenceLocker }))
);
const InboxSprintBoard = lazy(() =>
  import('../workmodes/InboxSprintBoard').then((m) => ({ default: m.InboxSprintBoard }))
);
const BlueprintSandboxApp = lazy(() =>
  import('../blueprint/BlueprintSandboxApp').then((m) => ({ default: m.BlueprintSandboxApp }))
);
const CrisisEncounterModal = lazy(() =>
  import('../workmodes/CrisisEncounterModal').then((m) => ({ default: m.CrisisEncounterModal }))
);
const MissionRunner = lazy(() =>
  import('../mission/MissionRunner').then((m) => ({ default: m.MissionRunner }))
);
const MorningStandupModal = lazy(() =>
  import('../recall/MorningStandupModal').then((m) => ({ default: m.MorningStandupModal }))
);
const PlacementModal = lazy(() =>
  import('../onboarding/PlacementModal').then((m) => ({ default: m.PlacementModal }))
);
const FocusSessionModal = lazy(() =>
  import('../focus/FocusSessionModal').then((m) => ({ default: m.FocusSessionModal }))
);
const AppTourModal = lazy(() =>
  import('../onboarding/AppTourModal').then((m) => ({ default: m.AppTourModal }))
);

function LazyFallback() {
  return (
    <div className="h-full w-full min-h-[240px] flex items-center justify-center p-6 text-xs font-code text-text-muted">
      Loading Hearthstack module...
    </div>
  );
}

export function Shell() {
  const { t, toggleLanguage } = useLanguage();
  const { profile, updateProfile, resetProfile, quotaWarning } = useStorage();

  const [activeView, setActiveView] = useState<WorkspaceView>('dashboard');
  const [activeMissionNodeId, setActiveMissionNodeId] = useState<string | null>(null);
  const [activeCrisisMode, setActiveCrisisMode] = useState<CrisisModeType | null>(null);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isPlacementOpen, setIsPlacementOpen] = useState(false);
  const [isFocusOpen, setIsFocusOpen] = useState(false);
  const [isIdhuEnnaOpen, setIsIdhuEnnaOpen] = useState(false);
  const [isTourOpen, setIsTourOpen] = useState(false);
  const [tourSubTab, setTourSubTab] = useState<TourSubTab | undefined>(undefined);
  const [tourShowWorkbenchMobile, setTourShowWorkbenchMobile] = useState<boolean | undefined>(undefined);

  const theme = profile.settings.theme === 'light' ? 'light' : 'dark';

  // Sync theme attribute on <html>
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'light' ? '#F7F5F0' : '#0B0D12');
    }
  }, [theme]);

  // Global Ctrl+K / Cmd+K shortcut (capture phase so it works even when editor is focused)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((open) => !open);
      }
    };
    document.addEventListener('keydown', handleKeyDown, { capture: true });
    return () => document.removeEventListener('keydown', handleKeyDown, { capture: true });
  }, []);

  const toggleTheme = useCallback(() => {
    updateProfile((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        theme: prev.settings.theme === 'light' ? 'dark' : 'light',
      },
    }));
  }, [updateProfile]);

  // Compute recommended next node if learner switches straight to Studio
  const fallbackNextNodeId = useMemo(() => {
    const phase = curriculumMap.phases.find((p) => p.id === profile.currentPhase) ?? curriculumMap.phases[0];
    const next = phase.nodes.find(
      (n) => !profile.nodeProgress[n.id] || (profile.nodeProgress[n.id].masteryScore || 0) < 0.85
    );
    return next?.id ?? phase.nodes[0]?.id ?? 'p0-terminal-basics';
  }, [profile.currentPhase, profile.nodeProgress]);

  const currentMissionId = activeMissionNodeId ?? fallbackNextNodeId;

  const activeMissionTitle = useMemo(() => {
    for (const p of curriculumMap.phases) {
      const found = p.nodes.find((n) => n.id === currentMissionId);
      if (found) return t(found.title);
    }
    return undefined;
  }, [currentMissionId, t]);

  const dueStandupCount = useMemo(() => {
    if (profile.fsrsCards.length === 0) return 2;
    return fsrsEngine.filterDueCards(profile.fsrsCards).length;
  }, [profile.fsrsCards]);

  const handleLaunchMission = useCallback((nodeId?: string) => {
    setActiveMissionNodeId(nodeId ?? fallbackNextNodeId);
    setActiveView('mission');
    setIsTourOpen(false);
  }, [fallbackNextNodeId]);

  const handleSelectView = useCallback(
    (view: WorkspaceView) => {
      setIsTourOpen(false);
      if (view === 'mission' && !activeMissionNodeId) {
        setActiveMissionNodeId(fallbackNextNodeId);
      }
      setActiveView(view);
    },
    [activeMissionNodeId, fallbackNextNodeId]
  );

  const handleNavigateTourStop = useCallback(
    (stop: TourStop) => {
      if (stop.view === 'mission' && !activeMissionNodeId) {
        setActiveMissionNodeId(fallbackNextNodeId);
      }
      setActiveView(stop.view);
      setTourSubTab(stop.subTab);
      setTourShowWorkbenchMobile(stop.id === 'mission-workbench' ? true : undefined);
    },
    [activeMissionNodeId, fallbackNextNodeId]
  );

  const handleCloseTour = useCallback(() => {
    setIsTourOpen(false);
    setTourSubTab(undefined);
    setTourShowWorkbenchMobile(undefined);
  }, []);

  return (
    <div className="h-[100dvh] bg-surface-desktop text-text-primary flex flex-col overflow-hidden relative font-ui">
      {quotaWarning && (
        <div className="bg-led-amber/15 text-led-amber border-b border-led-amber px-4 py-1.5 text-xs text-center font-code shrink-0 z-toast">
          {t(ui.settings.quotaWarning)}
        </div>
      )}

      {/* Top Telemetry Header */}
      <TopTelemetryBar
        profile={profile}
        activeView={activeView}
        activeMissionTitle={activeMissionTitle}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        onOpenFocus={() => setIsFocusOpen(true)}
        onOpenPlacement={() => setIsPlacementOpen(true)}
        onOpenTour={() => {
          setActiveView('dashboard');
          setIsTourOpen(true);
        }}
      />

      {/* Cockpit Body: Left Command Rail + Tiled Edge-to-Edge Stage */}
      <div className="flex-1 flex min-h-0 overflow-hidden">
        <CommandRail
          activeView={activeView}
          onSelectView={handleSelectView}
          hasActiveMission={!!activeMissionNodeId}
          dueStandupCount={dueStandupCount}
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenIdhuEnna={() => setIsIdhuEnnaOpen(true)}
        />

        <main className="flex-1 min-w-0 overflow-y-auto bg-drafting-grid pb-16 lg:pb-6">
          {activeView === 'dashboard' && (
            <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
              <Dashboard
                profile={profile}
                dueStandupCount={dueStandupCount}
                onOpenApp={(appId) => handleSelectView(appId)}
                onOpenMission={handleLaunchMission}
                onOpenCurriculum={() => handleSelectView('constellation')}
                onOpenStandup={() => handleSelectView('standup')}
                onOpenCrisis={(mode) => {
                  setActiveCrisisMode(mode);
                  handleSelectView('inbox');
                }}
                onOpenPlacement={() => setIsPlacementOpen(true)}
                onOpenTour={() => setIsTourOpen(true)}
              />
            </div>
          )}

          {activeView === 'mission' && (
            <Suspense fallback={<LazyFallback />}>
              <MissionRunner
                key={currentMissionId}
                nodeId={currentMissionId}
                profile={profile}
                onUpdateProfile={updateProfile}
                onClose={() => setActiveView('dashboard')}
                onLaunchMission={handleLaunchMission}
                tourRightTab={
                  isTourOpen &&
                  (tourSubTab === 'scratchpad' || tourSubTab === 'hints' || tourSubTab === 'sage')
                    ? tourSubTab
                    : undefined
                }
                tourShowWorkbenchMobile={isTourOpen ? tourShowWorkbenchMobile : undefined}
                onWorkbenchInteraction={() => {
                  setTourSubTab(undefined);
                  setTourShowWorkbenchMobile(undefined);
                }}
              />
            </Suspense>
          )}

          {activeView === 'constellation' && (
            <div className="p-3 sm:p-5 h-full">
              <Suspense fallback={<LazyFallback />}>
                <SkillConstellation
                  profile={profile}
                  onLaunchMission={handleLaunchMission}
                  tourViewMode={
                    isTourOpen && (tourSubTab === 'graph' || tourSubTab === 'matrix')
                      ? tourSubTab
                      : undefined
                  }
                  onViewModeChange={() => setTourSubTab(undefined)}
                />
              </Suspense>
            </div>
          )}

          {activeView === 'simLab' && (
            <div className="p-4 sm:p-6 max-w-7xl mx-auto">
              <Suspense fallback={<LazyFallback />}>
                <PySimLab />
              </Suspense>
            </div>
          )}

          {activeView === 'blueprint' && (
            <div className="p-4 sm:p-6 max-w-7xl mx-auto">
              <Suspense fallback={<LazyFallback />}>
                <BlueprintSandboxApp />
              </Suspense>
            </div>
          )}

          {activeView === 'devIde' && (
            <div className="p-3 sm:p-5 max-w-7xl mx-auto h-full">
              <Suspense fallback={<LazyFallback />}>
                <DevIdeWindow
                  virtualRepo={profile.virtualRepo}
                  onUpdateRepo={(nextRepo) =>
                    updateProfile((prev) => ({ ...prev, virtualRepo: nextRepo }))
                  }
                  tourMode={
                    isTourOpen &&
                    (tourSubTab === 'ide' || tourSubTab === 'asgi' || tourSubTab === 'git')
                      ? tourSubTab
                      : undefined
                  }
                  onModeChange={() => setTourSubTab(undefined)}
                />
              </Suspense>
            </div>
          )}

          {activeView === 'telemetry' && (
            <div className="p-4 sm:p-6 max-w-7xl mx-auto">
              <Suspense fallback={<LazyFallback />}>
                <TelemetryConsole
                  tourTab={
                    isTourOpen && (tourSubTab === 'load' || tourSubTab === 'sqlite')
                      ? tourSubTab
                      : undefined
                  }
                  onTabChange={() => setTourSubTab(undefined)}
                />
              </Suspense>
            </div>
          )}

          {activeView === 'inbox' && (
            <div className="p-4 sm:p-6 max-w-7xl mx-auto space-y-4">
              <Suspense fallback={<LazyFallback />}>
                <InboxSprintBoard
                  profile={profile}
                  onUpdateTicketStatus={(ticketId, nextStatus) =>
                    updateProfile((prev) => ({
                      ...prev,
                      ticketStates: { ...prev.ticketStates, [ticketId]: nextStatus },
                    }))
                  }
                  onOpenMission={handleLaunchMission}
                  onOpenCrisis={(mode) => setActiveCrisisMode(mode)}
                />
              </Suspense>
            </div>
          )}

          {activeView === 'standup' && (
            <div className="p-4 sm:p-6 max-w-4xl mx-auto">
              <Suspense fallback={<LazyFallback />}>
                <MorningStandupModal
                  isOpen={true}
                  embedded={true}
                  savedCards={profile.fsrsCards}
                  onSaveCards={(cards) =>
                    updateProfile((prev) => ({ ...prev, fsrsCards: cards }))
                  }
                  onClose={() => setActiveView('dashboard')}
                  onCompleteStandup={(xp) => {
                    updateProfile((prev) => {
                      const nextXP = prev.xp + xp;
                      const streakUpdate = applyDailyStreak(prev);
                      return {
                        ...prev,
                        xp: nextXP,
                        rank: rankFromXP(nextXP),
                        ...streakUpdate,
                      };
                    });
                  }}
                />
              </Suspense>
            </div>
          )}

          {activeView === 'evidence' && (
            <div className="p-4 sm:p-6 max-w-7xl mx-auto">
              <Suspense fallback={<LazyFallback />}>
                <EvidenceLocker profile={profile} />
              </Suspense>
            </div>
          )}

          {activeView === 'settings' && (
            <div className="p-4 sm:p-6 max-w-4xl mx-auto">
              <Suspense fallback={<LazyFallback />}>
                <SettingsPanel
                  profile={profile}
                  onUpdateProfile={updateProfile}
                  onResetProfile={resetProfile}
                  onClose={() => setActiveView('dashboard')}
                />
              </Suspense>
            </div>
          )}
        </main>
      </div>

      {/* Mobile Bottom Nav */}
      <MobileNav
        activeView={activeView}
        onSelectView={handleSelectView}
        onOpenIdhuEnna={() => setIsIdhuEnnaOpen(true)}
        onOpenFocus={() => setIsFocusOpen(true)}
        onOpenPlacement={() => setIsPlacementOpen(true)}
        onOpenTour={() => {
          setActiveView('dashboard');
          setIsTourOpen(true);
        }}
      />

      {/* Command Palette (Ctrl+K) */}
      {isCommandPaletteOpen && (
        <CommandPalette
          isOpen={isCommandPaletteOpen}
          onClose={() => setIsCommandPaletteOpen(false)}
          onSelectView={handleSelectView}
          onLaunchMission={handleLaunchMission}
          onLaunchCrisis={(mode) => setActiveCrisisMode(mode)}
          onToggleTheme={toggleTheme}
          onToggleLanguage={toggleLanguage}
          onOpenIdhuEnna={() => setIsIdhuEnnaOpen(true)}
          onOpenPlacement={() => setIsPlacementOpen(true)}
          onOpenFocus={() => setIsFocusOpen(true)}
          onOpenTour={() => {
            setActiveView('dashboard');
            setIsTourOpen(true);
          }}
        />
      )}

      {/* Crisis Encounter War-Room Overlay */}
      {activeCrisisMode && (
        <Suspense fallback={null}>
          <CrisisEncounterModal
            isOpen={!!activeCrisisMode}
            initialMode={activeCrisisMode}
            profile={profile}
            onUpdateProfile={updateProfile}
            onClose={() => setActiveCrisisMode(null)}
          />
        </Suspense>
      )}

      {/* Placement Diagnostic Modal */}
      {isPlacementOpen && (
        <Suspense fallback={null}>
          <PlacementModal
            isOpen={isPlacementOpen}
            onClose={() => setIsPlacementOpen(false)}
            onPlacementApplied={(res) => {
              updateProfile((prev) => {
                const updatedProgress = { ...prev.nodeProgress };
                const nowIso = new Date().toISOString();

                const markPhaseMastered = (phaseId: 'P0' | 'P1') => {
                  const phaseCfg = curriculumMap.phases.find((p) => p.id === phaseId);
                  phaseCfg?.nodes.forEach((n) => {
                    updatedProgress[n.id] = {
                      nodeId: n.id,
                      stepsCompleted: [0, 1, 2, 3, 4, 5, 6, 7],
                      masteryScore: 1.0,
                      attempts: 1,
                      completedAt: nowIso,
                    };
                  });
                };

                if (res.p0Passed) markPhaseMastered('P0');
                if (res.p1Passed) markPhaseMastered('P1');

                const nextXP = prev.xp + res.xpAwarded;
                let nextPhase = prev.currentPhase;
                if (res.p0Passed && res.p1Passed) nextPhase = 'P2';
                else if (res.p0Passed && prev.currentPhase === 'P0') nextPhase = 'P1';

                return {
                  ...prev,
                  xp: nextXP,
                  rank: rankFromXP(nextXP),
                  currentPhase: nextPhase,
                  nodeProgress: updatedProgress,
                };
              });
            }}
          />
        </Suspense>
      )}

      {/* Deep Focus Session Modal */}
      {isFocusOpen && (
        <Suspense fallback={null}>
          <FocusSessionModal
            isOpen={isFocusOpen}
            onClose={() => setIsFocusOpen(false)}
            onFocusCompleted={(mins) => {
              updateProfile((prev) => {
                const nextXP = prev.xp + mins * 2;
                const boostUntil = new Date(Date.now() + 30 * 60 * 1000).toISOString();
                return {
                  ...prev,
                  xp: nextXP,
                  rank: rankFromXP(nextXP),
                  focusSessionsCompleted: prev.focusSessionsCompleted + 1,
                  activeFocusUntil: boostUntil,
                };
              });
            }}
          />
        </Suspense>
      )}

      {/* Idhu enna? Bilingual Helper Drawer */}
      <IdhuEnnaDrawer isOpen={isIdhuEnnaOpen} onClose={() => setIsIdhuEnnaOpen(false)} />

      {/* On-Demand App Tour Guide */}
      {isTourOpen && (
        <Suspense fallback={null}>
          <AppTourModal
            isOpen={isTourOpen}
            onClose={handleCloseTour}
            onStartLesson1={() => handleLaunchMission('p0-terminal-basics')}
            onOpenApp={(appId) => handleSelectView(appId)}
            onNavigateStop={handleNavigateTourStop}
            onOpenIdhuEnna={() => setIsIdhuEnnaOpen(true)}
            onOpenPlacement={() => setIsPlacementOpen(true)}
          />
        </Suspense>
      )}
    </div>
  );
}
