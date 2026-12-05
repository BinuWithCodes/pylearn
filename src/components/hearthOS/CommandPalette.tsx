import { useState, useEffect, useMemo, useRef } from 'react';
import {
  Search,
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
  Swords,
  X,
} from 'lucide-react';
import { curriculumMap } from '../../content/curriculum-map';
import { useLanguage } from '../../i18n';
import type { WorkspaceView } from './types';
import type { CrisisModeType } from '../workmodes/CrisisEncounterModal';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectView: (view: WorkspaceView) => void;
  onLaunchMission: (nodeId: string) => void;
  onLaunchCrisis: (mode: CrisisModeType) => void;
  onToggleTheme: () => void;
  onToggleLanguage: () => void;
  onOpenIdhuEnna: () => void;
  onOpenPlacement: () => void;
  onOpenFocus: () => void;
  onOpenTour?: () => void;
}

interface PaletteItem {
  id: string;
  category: string;
  title: string;
  subtitle?: string;
  icon: typeof Search;
  keywords: string;
  action: () => void;
}

export function CommandPalette({
  isOpen,
  onClose,
  onSelectView,
  onLaunchMission,
  onLaunchCrisis,
  onToggleTheme,
  onToggleLanguage,
  onOpenIdhuEnna,
  onOpenPlacement,
  onOpenFocus,
  onOpenTour,
}: CommandPaletteProps) {
  const { t } = useLanguage();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 20);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const staticItems: PaletteItem[] = useMemo(
    () => [
      { id: 'v-cockpit', category: 'Workspaces', title: 'Cockpit Home', subtitle: 'Mission control & Kadai schematic', icon: LayoutDashboard, keywords: 'home dashboard cockpit', action: () => onSelectView('dashboard') },
      { id: 'v-mission', category: 'Workspaces', title: 'Mission Studio', subtitle: 'Split-pane interactive lesson studio', icon: Compass, keywords: 'mission lesson learn studio', action: () => onSelectView('mission') },
      { id: 'v-map', category: 'Workspaces', title: 'Roadmap & Skill Constellation', subtitle: '13-phase graph + 319 nodes syllabus', icon: MapIcon, keywords: 'constellation roadmap curriculum map', action: () => onSelectView('constellation') },
      { id: 'v-sim', category: 'Workbench', title: 'Python Sim Lab (PySimLab)', subtitle: 'X-Ray trace, ShopShelf, Hash, Robot, Big-O', icon: PlaySquare, keywords: 'sim lab pysimlab trace memory', action: () => onSelectView('simLab') },
      { id: 'v-ide', category: 'Workbench', title: 'Dev IDE & ASGI Tester', subtitle: 'CodeMirror 6 + Pyodide 3.12 + FastAPI', icon: Terminal, keywords: 'ide code terminal fastapi asgi git', action: () => onSelectView('devIde') },
      { id: 'v-bp', category: 'Workbench', title: 'Blueprint Lab', subtitle: 'Parsons blocks & architecture wiring', icon: Network, keywords: 'blueprint parsons wiring', action: () => onSelectView('blueprint') },
      { id: 'v-tel', category: 'Workbench', title: 'DB & Telemetry Console', subtitle: 'SQLite EXPLAIN + 1x-100x traffic simulator', icon: Activity, keywords: 'telemetry db sqlite load 100x', action: () => onSelectView('telemetry') },
      { id: 'v-ops', category: 'Workbench', title: 'Ops & Incidents Hub', subtitle: 'Inbox tickets, Bosses, Dungeons, Sirens, PR Dojo', icon: ShieldAlert, keywords: 'ops inbox tickets crisis boss dungeon', action: () => onSelectView('inbox') },
      { id: 'v-standup', category: 'Mastery', title: 'Morning Standup Recall Queue', subtitle: 'FSRS flashcards & cold-start repair', icon: Brain, keywords: 'standup fsrs recall flashcards', action: () => onSelectView('standup') },
      { id: 'v-evidence', category: 'Mastery', title: 'Evidence Locker', subtitle: 'Badges, bugs fixed & interview portfolio', icon: Award, keywords: 'evidence badges portfolio', action: () => onSelectView('evidence') },
      { id: 'v-settings', category: 'Mastery', title: 'Settings & Sage AI Key', subtitle: 'Theme, Tanglish, export/import JSON, API key', icon: Settings, keywords: 'settings sage api key export import', action: () => onSelectView('settings') },
      { id: 'c-boss', category: 'Operations', title: 'Launch Crisis Boss Battle', subtitle: 'Ground production outage boss', icon: Swords, keywords: 'boss battle crisis', action: () => onLaunchCrisis('boss') },
      { id: 'c-arch', category: 'Operations', title: 'Legacy Code Archaeology', subtitle: 'Characterize & safely refactor legacy Python', icon: ShieldAlert, keywords: 'legacy archaeology refactor characterization', action: () => onLaunchCrisis('archaeology') },
      { id: 'c-rfc', category: 'Operations', title: 'RFC & Tradeoff Arena', subtitle: 'Compare latency/cost math & defend architecture', icon: Activity, keywords: 'rfc tradeoff arena architecture pagination queue', action: () => onLaunchCrisis('tradeoff') },
      { id: 'a-theme', category: 'Quick Actions', title: 'Toggle Dark / Light Theme', subtitle: 'Switch Obsidian Workbench ↔ Studio Paper', icon: Sun, keywords: 'theme dark light paper obsidian', action: onToggleTheme },
      { id: 'a-lang', category: 'Quick Actions', title: 'Switch English / Tanglish', subtitle: 'Toggle UI & intuition language', icon: Languages, keywords: 'language english tanglish tamil', action: onToggleLanguage },
      { id: 'a-idhu', category: 'Quick Actions', title: 'Open Idhu enna? Glossary', subtitle: 'Plain Tanglish & English engineering dictionary', icon: Sparkles, keywords: 'idhu enna glossary help terms', action: onOpenIdhuEnna },
      { id: 'a-place', category: 'Quick Actions', title: 'Onboarding Placement & Phase Test-Out', subtitle: 'Skip P0/P1 or test out of a phase', icon: Compass, keywords: 'placement test out skip', action: onOpenPlacement },
      { id: 'a-focus', category: 'Quick Actions', title: 'Start Deep Focus Session', subtitle: 'Gentle 25m focus timer', icon: Moon, keywords: 'focus timer pomodoro', action: onOpenFocus },
      ...(onOpenTour
        ? [
            {
              id: 'a-tour',
              category: 'Quick Actions',
              title: 'Start Full HearthOS Guided Tour',
              subtitle: 'Walk through every page, feature & module (19 stops)',
              icon: MapIcon,
              keywords: 'tour guide walkthrough help modules pages',
              action: onOpenTour,
            },
          ]
        : []),
    ],
    [onSelectView, onLaunchCrisis, onToggleTheme, onToggleLanguage, onOpenIdhuEnna, onOpenPlacement, onOpenFocus, onOpenTour]
  );

  const allNodes: PaletteItem[] = useMemo(() => {
    const items: PaletteItem[] = [];
    for (const phase of curriculumMap.phases) {
      for (const node of phase.nodes) {
        items.push({
          id: `node-${node.id}`,
          category: `${phase.id} Nodes`,
          title: t(node.title),
          subtitle: node.kadaiTieIn,
          icon: Compass,
          keywords: `${node.id} ${node.phase} ${node.tags.join(' ')} ${node.title.en} ${node.title.ta}`,
          action: () => onLaunchMission(node.id),
        });
      }
    }
    return items;
  }, [t, onLaunchMission]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return staticItems.slice(0, 12);
    const matchedStatic = staticItems.filter(
      (i) => i.title.toLowerCase().includes(q) || i.keywords.toLowerCase().includes(q)
    );
    const matchedNodes = allNodes
      .filter((n) => n.title.toLowerCase().includes(q) || n.keywords.toLowerCase().includes(q))
      .slice(0, 10);
    return [...matchedStatic, ...matchedNodes];
  }, [query, staticItems, allNodes]);

  const safeSelectedIndex = results.length > 0 ? Math.min(selectedIndex, results.length - 1) : 0;

  if (!isOpen) return null;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(() => Math.min(safeSelectedIndex + 1, Math.max(results.length - 1, 0)));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(() => Math.max(safeSelectedIndex - 1, 0));
    } else if (e.key === 'Enter' && results[safeSelectedIndex]) {
      e.preventDefault();
      results[safeSelectedIndex].action();
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-modal bg-black/60 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4"
      onClick={onClose}
      onKeyDown={handleKeyDown}
    >
      <div
        role="dialog"
        aria-label="Command Palette"
        className="w-full max-w-xl bg-surface-panel border border-surface-border rounded-xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 px-3.5 py-3 border-b border-surface-border bg-surface-panel-alt/60">
          <Search className="w-4 h-4 text-brand-copper shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Jump to workspace, lesson node (e.g. FastAPI, dict), or action..."
            className="flex-1 bg-transparent text-sm text-text-primary placeholder:text-text-muted focus:outline-none font-ui"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Command Palette"
            className="p-1 rounded text-text-muted hover:text-text-primary"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-1.5 space-y-0.5">
          {results.length === 0 ? (
            <div className="py-8 text-center text-xs text-text-muted font-code">
              No matching command or curriculum node found.
            </div>
          ) : (
            results.map((item, idx) => {
              const Icon = item.icon;
              const active = idx === safeSelectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => {
                    item.action();
                    onClose();
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${
                    active ? 'bg-surface-panel-hover text-text-primary' : 'text-text-secondary hover:bg-surface-panel-alt'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-brand-copper' : 'text-text-muted'}`} />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-semibold truncate">{item.title}</div>
                    {item.subtitle && <div className="text-[11px] text-text-muted truncate">{item.subtitle}</div>}
                  </div>
                  <span className="text-[10px] font-code px-1.5 py-0.5 rounded bg-surface-panel-alt border border-surface-border text-text-muted shrink-0">
                    {item.category}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
