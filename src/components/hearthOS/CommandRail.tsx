import { useState } from 'react';
import {
  LayoutDashboard,
  Compass,
  Map as MapIcon,
  PlaySquare,
  Terminal,
  Network,
  Activity,
  ShieldAlert,
  Brain,
  Award,
  Settings,
  Sun,
  Moon,
  Languages,
  Sparkles,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';
import { useLanguage } from '../../i18n';
import type { WorkspaceView } from './types';
import type { ThemeMode } from '../../tokens/design-tokens';

interface CommandRailProps {
  activeView: WorkspaceView;
  onSelectView: (view: WorkspaceView) => void;
  hasActiveMission: boolean;
  dueStandupCount: number;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenIdhuEnna: () => void;
}

interface NavItem {
  id: WorkspaceView;
  label: { en: string; ta: string };
  icon: typeof LayoutDashboard;
  badge?: string;
  pulse?: boolean;
}

export function CommandRail({
  activeView,
  onSelectView,
  hasActiveMission,
  dueStandupCount,
  theme,
  onToggleTheme,
  onOpenIdhuEnna,
}: CommandRailProps) {
  const { t, language, toggleLanguage } = useLanguage();
  const [expanded, setExpanded] = useState(true);

  const groups: { title: { en: string; ta: string }; items: NavItem[] }[] = [
    {
      title: { en: 'Workspace', ta: 'Workspace' },
      items: [
        { id: 'dashboard', label: { en: 'Cockpit', ta: 'Cockpit' }, icon: LayoutDashboard },
        {
          id: 'mission',
          label: { en: 'Mission Studio', ta: 'Mission Studio' },
          icon: Compass,
          pulse: hasActiveMission,
        },
        { id: 'constellation', label: { en: 'Roadmap & Map', ta: 'Roadmap & Map' }, icon: MapIcon },
      ],
    },
    {
      title: { en: 'Workbench', ta: 'Workbench' },
      items: [
        { id: 'simLab', label: { en: 'Sim Lab', ta: 'Sim Lab' }, icon: PlaySquare },
        { id: 'devIde', label: { en: 'IDE & ASGI', ta: 'IDE & ASGI' }, icon: Terminal },
        { id: 'blueprint', label: { en: 'Blueprint Lab', ta: 'Blueprint Lab' }, icon: Network },
        { id: 'telemetry', label: { en: 'DB & Telemetry', ta: 'DB & Telemetry' }, icon: Activity },
        { id: 'inbox', label: { en: 'Ops & Incidents', ta: 'Ops & Incidents' }, icon: ShieldAlert },
      ],
    },
    {
      title: { en: 'Mastery', ta: 'Mastery' },
      items: [
        {
          id: 'standup',
          label: { en: 'Standup Queue', ta: 'Standup Queue' },
          icon: Brain,
          badge: dueStandupCount > 0 ? String(dueStandupCount) : undefined,
        },
        { id: 'evidence', label: { en: 'Evidence Locker', ta: 'Evidence Locker' }, icon: Award },
      ],
    },
  ];

  return (
    <aside
      data-tour-target="tour-dock"
      aria-label="Hearthstack Command Rail"
      className={`hidden lg:flex flex-col shrink-0 border-r border-surface-border bg-surface-panel transition-all duration-fast select-none ${
        expanded ? 'w-52' : 'w-14'
      }`}
    >
      {/* Collapse / Expand Header */}
      <div className="h-11 px-2.5 flex items-center justify-between border-b border-surface-border shrink-0">
        {expanded && (
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 rounded-sm bg-brand-copper shrink-0" />
            <span className="font-ui font-bold text-xs tracking-tight text-text-primary truncate">
              HEARTHSTACK
            </span>
          </div>
        )}
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="p-1.5 rounded-md text-text-muted hover:text-text-primary hover:bg-surface-panel-hover transition-colors mx-auto lg:mx-0"
          title={expanded ? 'Collapse rail' : 'Expand rail'}
          aria-label={expanded ? 'Collapse navigation rail' : 'Expand navigation rail'}
        >
          {expanded ? <PanelLeftClose className="w-4 h-4" /> : <PanelLeftOpen className="w-4 h-4" />}
        </button>
      </div>

      {/* Navigation Groups */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-5">
        {groups.map((group) => (
          <div key={group.title.en} className="space-y-1">
            {expanded && (
              <div className="px-2 pb-1 text-[10px] font-code uppercase tracking-widest text-text-muted">
                {t(group.title)}
              </div>
            )}
            {group.items.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectView(item.id)}
                  title={!expanded ? t(item.label) : undefined}
                  aria-label={t(item.label)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative w-full flex items-center gap-2.5 px-2.5 py-2 rounded-md text-xs font-ui transition-colors ${
                    isActive
                      ? 'bg-surface-panel-alt text-text-primary font-semibold'
                      : 'text-text-secondary hover:text-text-primary hover:bg-surface-panel-hover/60'
                  }`}
                >
                  {isActive && (
                    <span className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r bg-brand-copper" />
                  )}
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? 'text-brand-copper' : item.pulse ? 'text-led-cyan' : 'text-text-muted'
                    }`}
                  />
                  {expanded && <span className="truncate flex-1 text-left">{t(item.label)}</span>}
                  {expanded && item.badge && (
                    <span className="px-1.5 py-0.5 text-[10px] font-code rounded bg-brand-copper/15 text-brand-copper border border-brand-copper/30">
                      {item.badge}
                    </span>
                  )}
                  {!expanded && item.pulse && (
                    <span className="absolute right-1.5 top-1.5 w-1.5 h-1.5 rounded-full bg-brand-copper" />
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Footer Controls */}
      <div
        data-tour-target="tour-top-lang"
        className="border-t border-surface-border p-2 space-y-1 shrink-0"
      >
        <button
          type="button"
          onClick={onOpenIdhuEnna}
          title="Idhu enna? Glossary"
          aria-label="Idhu enna?"
          className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-xs font-ui text-led-amber hover:bg-surface-panel-hover/60 transition-colors"
        >
          <Sparkles className="w-4 h-4 shrink-0" />
          {expanded && <span className="truncate font-code">Idhu enna?</span>}
        </button>

        <button
          type="button"
          onClick={toggleLanguage}
          title={language === 'en' ? 'Switch to Tanglish' : 'Switch to English'}
          aria-label="Toggle language"
          className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-xs font-ui text-text-secondary hover:text-text-primary hover:bg-surface-panel-hover/60 transition-colors"
        >
          <Languages className="w-4 h-4 shrink-0 text-led-cyan" />
          {expanded && (
            <span className="flex-1 flex items-center justify-between">
              <span>Language</span>
              <span className="font-code text-[10px] px-1.5 py-0.5 rounded bg-surface-panel-alt border border-surface-border uppercase">
                {language}
              </span>
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={onToggleTheme}
          title={theme === 'dark' ? 'Switch to Light Paper theme' : 'Switch to Dark Workbench theme'}
          aria-label="Toggle color theme"
          className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-xs font-ui text-text-secondary hover:text-text-primary hover:bg-surface-panel-hover/60 transition-colors"
        >
          {theme === 'dark' ? (
            <Sun className="w-4 h-4 shrink-0 text-led-amber" />
          ) : (
            <Moon className="w-4 h-4 shrink-0 text-led-cyan" />
          )}
          {expanded && (
            <span className="flex-1 flex items-center justify-between">
              <span>Theme</span>
              <span className="font-code text-[10px] px-1.5 py-0.5 rounded bg-surface-panel-alt border border-surface-border capitalize">
                {theme}
              </span>
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => onSelectView('settings')}
          title="Settings"
          aria-label="Settings"
          className={`relative w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-xs font-ui transition-colors ${
            activeView === 'settings'
              ? 'bg-surface-panel-alt text-text-primary font-semibold'
              : 'text-text-secondary hover:text-text-primary hover:bg-surface-panel-hover/60'
          }`}
        >
          {activeView === 'settings' && (
            <span className="absolute left-0 top-1 bottom-1 w-[3px] rounded-r bg-brand-copper" />
          )}
          <Settings className="w-4 h-4 shrink-0 text-text-muted" />
          {expanded && <span>Settings</span>}
        </button>
      </div>
    </aside>
  );
}
