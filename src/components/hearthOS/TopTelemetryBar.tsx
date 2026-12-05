import { Search, Flame, Shield, Clock, Compass, Map, Sun, Moon, Languages } from 'lucide-react';
import { useLanguage } from '../../i18n';
import { RankBadge, LEDIndicator } from '../ui';
import type { LearnerProfile } from '../../storage/adapter';
import type { WorkspaceView } from './types';
import type { ThemeMode } from '../../tokens/design-tokens';

interface TopTelemetryBarProps {
  profile: LearnerProfile;
  activeView: WorkspaceView;
  activeMissionTitle?: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenCommandPalette: () => void;
  onOpenFocus: () => void;
  onOpenPlacement: () => void;
  onOpenTour: () => void;
}

const VIEW_TITLES: Record<WorkspaceView, string> = {
  dashboard: 'Cockpit',
  mission: 'Mission Studio',
  constellation: 'Roadmap & Constellation',
  simLab: 'Python Sim Lab',
  devIde: 'Dev IDE & ASGI',
  blueprint: 'Blueprint Lab',
  telemetry: 'DB & Telemetry',
  inbox: 'Ops & Incidents',
  standup: 'Morning Standup',
  evidence: 'Evidence Locker',
  settings: 'Settings',
};

export function TopTelemetryBar({
  profile,
  activeView,
  activeMissionTitle,
  theme,
  onToggleTheme,
  onOpenCommandPalette,
  onOpenFocus,
  onOpenPlacement,
  onOpenTour,
}: TopTelemetryBarProps) {
  const { language, toggleLanguage } = useLanguage();

  return (
    <header className="h-11 w-full bg-surface-panel border-b border-surface-border px-2.5 sm:px-3 lg:px-4 flex items-center justify-between gap-1.5 sm:gap-2 text-xs font-ui select-none z-status-bar shrink-0">
      {/* Left: Brand (mobile) + Breadcrumb */}
      <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 shrink-0 lg:shrink">
        <div className="flex items-center gap-1.5 lg:hidden shrink-0">
          <span className="w-2.5 h-2.5 rounded-sm bg-brand-copper shrink-0" />
          <span className="font-bold text-text-primary tracking-tight text-[11px] sm:text-xs">Hearthstack</span>
        </div>

        <div className="hidden lg:flex items-center gap-2 text-text-muted font-code text-[11px] min-w-0">
          <LEDIndicator color="emerald" size="sm" pulse />
          <span className="text-text-secondary font-semibold">{VIEW_TITLES[activeView]}</span>
          {activeView === 'mission' && activeMissionTitle && (
            <>
              <span>/</span>
              <span className="text-text-primary truncate max-w-[260px]">{activeMissionTitle}</span>
            </>
          )}
          <span className="px-1.5 py-0.5 rounded bg-surface-panel-alt border border-surface-border text-[10px] text-brand-copper">
            {profile.currentPhase} • kadai
          </span>
        </div>
      </div>

      {/* Center: Ctrl+K Command Palette Trigger */}
      <button
        type="button"
        onClick={onOpenCommandPalette}
        data-tour-target="tour-top-tools"
        aria-label="Open Command Palette"
        className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1 rounded-md bg-surface-panel-alt hover:bg-surface-panel-hover border border-surface-border text-text-muted hover:text-text-primary transition-colors w-auto sm:w-72 justify-between min-w-0 shrink"
      >
        <span className="flex items-center gap-1.5 truncate text-[11px]">
          <Search className="w-3.5 h-3.5 text-brand-copper shrink-0" />
          <span className="hidden sm:inline truncate">Jump to node or tool...</span>
          <span className="sm:hidden truncate">Search</span>
        </span>
        <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-code rounded bg-surface-panel border border-surface-border text-text-secondary whitespace-nowrap shrink-0">
          Ctrl K
        </kbd>
      </button>

      {/* Right: Quick Actions + Telemetry */}
      <div data-tour-target="tour-top-actions" className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        <button
          type="button"
          onClick={onOpenPlacement}
          aria-label="Placement"
          title="Placement & Phase Test-Out"
          className="hidden md:flex items-center gap-1 px-2 py-1 rounded-md bg-surface-panel-alt hover:bg-surface-panel-hover border border-surface-border text-[11px] font-code text-text-secondary hover:text-text-primary transition-colors"
        >
          <Compass className="w-3.5 h-3.5 text-led-cyan" />
          <span className="hidden xl:inline">Placement</span>
        </button>

        <button
          type="button"
          onClick={onOpenFocus}
          aria-label="Deep Focus"
          title="Deep Focus Mode"
          className="hidden sm:flex items-center gap-1 px-2 py-1 rounded-md bg-surface-panel-alt hover:bg-surface-panel-hover border border-surface-border text-[11px] font-code text-text-secondary hover:text-text-primary transition-colors"
        >
          <Clock className="w-3.5 h-3.5 text-led-amber" />
          <span className="hidden xl:inline">Focus</span>
        </button>

        <button
          type="button"
          onClick={onOpenTour}
          aria-label="App Tour"
          title="Full HearthOS Guided Tour"
          className="hidden sm:flex items-center gap-1 px-2 py-1 rounded-md bg-surface-panel-alt hover:bg-surface-panel-hover border border-surface-border text-[11px] font-code text-led-emerald transition-colors"
        >
          <Map className="w-3.5 h-3.5" />
          <span className="hidden md:inline">App Tour</span>
        </button>

        {/* Mobile Theme & Language quick toggles */}
        <div data-tour-target="tour-top-lang" className="flex items-center gap-1 lg:hidden">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label="Toggle language"
            className="flex items-center gap-1 px-1.5 py-1 rounded-md bg-surface-panel-alt border border-surface-border text-[11px] font-code text-text-secondary"
          >
            <Languages className="w-3.5 h-3.5 text-led-cyan" />
            <span className="uppercase">{language}</span>
          </button>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle color theme"
            className="p-1.5 rounded-md bg-surface-panel-alt border border-surface-border text-text-secondary"
          >
            {theme === 'dark' ? <Sun className="w-3.5 h-3.5 text-led-amber" /> : <Moon className="w-3.5 h-3.5 text-led-cyan" />}
          </button>
        </div>

        {/* Rank, XP, Streak */}
        <div className="hidden sm:block">
          <RankBadge rank={profile.rank} />
        </div>

        <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-surface-panel-alt border border-surface-border font-code tabular-nums">
          <span className="text-[10px] text-text-muted uppercase hidden md:inline">XP</span>
          <span className="font-bold text-brand-copper">{profile.xp.toLocaleString()}</span>
          <span className="text-surface-border">|</span>
          <span className="flex items-center gap-0.5 text-led-amber">
            <Flame className="w-3.5 h-3.5 fill-led-amber" />
            <span className="font-bold">{profile.streak}</span>
          </span>
          {profile.shieldDays > 0 && (
            <span className="flex items-center gap-0.5 text-led-cyan text-[10px]">
              <Shield className="w-2.5 h-2.5" />
              <span>{profile.shieldDays}</span>
            </span>
          )}
        </div>
      </div>
    </header>
  );
}
