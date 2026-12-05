import { useState } from 'react';
import {
  LayoutDashboard,
  Compass,
  Map as MapIcon,
  Layers,
  PlaySquare,
  Terminal,
  Network,
  Activity,
  ShieldAlert,
  Brain,
  Award,
  Settings,
  Sparkles,
  Clock,
  X,
} from 'lucide-react';
import { useLanguage } from '../../i18n';
import type { WorkspaceView } from './types';

interface MobileNavProps {
  activeView: WorkspaceView;
  onSelectView: (view: WorkspaceView) => void;
  onOpenIdhuEnna: () => void;
  onOpenFocus: () => void;
  onOpenPlacement: () => void;
  onOpenTour?: () => void;
}

export function MobileNav({
  activeView,
  onSelectView,
  onOpenIdhuEnna,
  onOpenFocus,
  onOpenPlacement,
  onOpenTour,
}: MobileNavProps) {
  const { t } = useLanguage();
  const [benchOpen, setBenchOpen] = useState(false);

  const primaryTabs: { id: WorkspaceView; label: { en: string; ta: string }; icon: typeof LayoutDashboard }[] = [
    { id: 'dashboard', label: { en: 'Cockpit', ta: 'Cockpit' }, icon: LayoutDashboard },
    { id: 'mission', label: { en: 'Studio', ta: 'Studio' }, icon: Compass },
    { id: 'constellation', label: { en: 'Roadmap', ta: 'Roadmap' }, icon: MapIcon },
  ];

  const benchItems: { id: WorkspaceView; label: string; icon: typeof Terminal }[] = [
    { id: 'simLab', label: 'Sim Lab', icon: PlaySquare },
    { id: 'devIde', label: 'IDE & ASGI', icon: Terminal },
    { id: 'blueprint', label: 'Blueprint Lab', icon: Network },
    { id: 'telemetry', label: 'DB & Telemetry', icon: Activity },
    { id: 'inbox', label: 'Ops & Incidents', icon: ShieldAlert },
    { id: 'standup', label: 'Standup Queue', icon: Brain },
    { id: 'evidence', label: 'Evidence Locker', icon: Award },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <>
      {benchOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-modal lg:hidden"
          onClick={() => setBenchOpen(false)}
        >
          <div
            className="absolute bottom-16 left-3 right-3 bg-surface-panel border border-surface-border rounded-xl p-4 shadow-2xl space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-code uppercase tracking-wider text-text-muted">
                Workbench & Tools
              </span>
              <button
                type="button"
                onClick={() => setBenchOpen(false)}
                aria-label="Close bench drawer"
                className="p-1 rounded text-text-muted hover:text-text-primary"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {benchItems.map((item) => {
                const Icon = item.icon;
                const active = activeView === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onSelectView(item.id);
                      setBenchOpen(false);
                    }}
                    className={`flex items-center gap-2.5 p-2.5 rounded-lg border text-xs font-ui text-left ${
                      active
                        ? 'bg-brand-copper/10 border-brand-copper text-brand-copper font-semibold'
                        : 'bg-surface-panel-alt border-surface-border text-text-primary'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 pt-2 border-t border-surface-border">
              <button
                type="button"
                onClick={() => {
                  setBenchOpen(false);
                  onOpenIdhuEnna();
                }}
                className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-led-amber/10 border border-led-amber/30 text-led-amber text-xs font-code"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Idhu enna?</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setBenchOpen(false);
                  onOpenFocus();
                }}
                className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-surface-panel-alt border border-surface-border text-text-secondary text-xs font-code"
              >
                <Clock className="w-3.5 h-3.5" />
                <span>Focus</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setBenchOpen(false);
                  onOpenPlacement();
                }}
                className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-surface-panel-alt border border-surface-border text-text-secondary text-xs font-code"
              >
                <span>Test-Out</span>
              </button>
              {onOpenTour && (
                <button
                  type="button"
                  onClick={() => {
                    setBenchOpen(false);
                    onOpenTour();
                  }}
                  className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-led-emerald/10 border border-led-emerald/30 text-led-emerald text-xs font-code"
                >
                  <span>Tour</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      <nav
        data-tour-target="tour-dock"
        aria-label="Mobile Navigation"
        className="fixed bottom-0 left-0 right-0 h-14 bg-surface-panel/95 backdrop-blur-xl border-t border-surface-border px-2 flex items-center justify-around z-dock lg:hidden"
      >
        {primaryTabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeView === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectView(tab.id)}
              aria-label={t(tab.label)}
              className={`relative flex flex-col items-center justify-center flex-1 h-full gap-0.5 ${
                active ? 'text-brand-copper font-semibold' : 'text-text-secondary'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="text-[10px] font-ui leading-none">{t(tab.label)}</span>
              {active && <span className="absolute top-0 left-4 right-4 h-[2px] bg-brand-copper rounded-b" />}
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => setBenchOpen((o) => !o)}
          aria-label="Workbench"
          className={`relative flex flex-col items-center justify-center flex-1 h-full gap-0.5 ${
            benchOpen ? 'text-brand-copper font-semibold' : 'text-text-secondary'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span className="text-[10px] font-ui leading-none">Workbench</span>
        </button>
      </nav>
    </>
  );
}
