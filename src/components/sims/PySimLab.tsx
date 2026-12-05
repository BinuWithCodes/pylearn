import { useState } from 'react';
import {
  PlaySquare,
  TrendingUp,
  ShoppingBag,
  Hash,
  Bot,
  Code2,
  Layers,
} from 'lucide-react';
import { simulationCatalog } from '../../content/sims';
import type { PySimDef } from '../../content/sim-types';
import { InteractiveSimHost } from './InteractiveSimHost';
import { ShopShelfSim } from './microworlds/ShopShelfSim';
import { PriceTagHashSim } from './microworlds/PriceTagHashSim';
import { CodeRobotSim } from './microworlds/CodeRobotSim';
import { BigOPlayground } from './microworlds/BigOPlayground';

type SimViewType =
  | 'p1-sim-references-aliasing'
  | 'p1-sim-mutable-defaults'
  | 'p1-sim-shelf-lists'
  | 'p1-sim-hash-maps'
  | 'p1-sim-robot-grid'
  | 'big-o-playground'
  | 'custom-code';

interface PySimLabProps {
  initialSimId?: string;
  onMasteryEarned?: () => void;
}

export function PySimLab({ initialSimId, onMasteryEarned }: PySimLabProps) {
  const [activeView, setActiveView] = useState<SimViewType>(
    (initialSimId as SimViewType) || 'p1-sim-references-aliasing'
  );

  // Custom user code for custom-code trace view
  const [customCode, setCustomCode] = useState<string>(
    '# Type any Python code to trace its stack & heap\nx = [10, 20]\ny = x\ny.append(30)\nprint("x is y:", x is y)'
  );

  const customSimDef: PySimDef = {
    id: 'custom-code-sim',
    conceptId: 'custom-code',
    engine: 'code-visualizer',
    title: {
      en: 'Custom Code Visualizer',
      ta: 'Custom Code Visualizer',
    },
    subtitle: {
      en: 'Inspect variables, stack frames, and heap pointers in real time',
      ta: 'Python code-a trace panni stack matrum heap memory-a paaru',
    },
    initialMode: 'watch',
    code: customCode,
    kadaiAnalogy: {
      en: 'Your custom sandbox running inside HearthOS.',
      ta: 'Unnudaiya sondha sandbox.',
    },
  };

  const navItems = [
    {
      id: 'p1-sim-references-aliasing',
      label: 'Pointer Aliasing (is vs ==)',
      icon: Layers,
      type: 'sim',
    },
    {
      id: 'p1-sim-mutable-defaults',
      label: 'Mutable Default Trap',
      icon: PlaySquare,
      type: 'sim',
    },
    {
      id: 'p1-sim-shelf-lists',
      label: 'ShopShelf: List Shift Costs',
      icon: ShoppingBag,
      type: 'microworld',
    },
    {
      id: 'p1-sim-hash-maps',
      label: 'PriceTag: Hash Tables',
      icon: Hash,
      type: 'microworld',
    },
    {
      id: 'p1-sim-robot-grid',
      label: 'CodeRobot: Loops & Flow',
      icon: Bot,
      type: 'microworld',
    },
    {
      id: 'big-o-playground',
      label: 'Big-O Playground',
      icon: TrendingUp,
      type: 'microworld',
    },
    {
      id: 'custom-code',
      label: 'Custom Code Tracer',
      icon: Code2,
      type: 'custom',
    },
  ];

  return (
    <div className="flex flex-col md:flex-row gap-4 h-full">
      {/* Sidebar: Navigation Catalog */}
      <div
        data-tour-target="tour-simlab-catalog"
        className="w-full md:w-64 shrink-0 flex flex-col gap-1.5 p-2 bg-surface-panel-alt/70 border border-surface-border rounded-xl"
      >
        <div className="px-2 py-1 text-[10px] font-code uppercase text-text-muted tracking-wider font-semibold">
          PySimLab Catalog
        </div>

        <div className="flex flex-row md:flex-col gap-1 overflow-x-auto pb-1 md:pb-0">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id as SimViewType)}
                className={`flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs font-code transition-all whitespace-nowrap text-left ${
                  isActive
                    ? 'bg-led-cyan text-text-inverse font-bold shadow-sm shadow-led-cyan/20'
                    : 'text-text-secondary hover:text-text-primary hover:bg-surface-panel'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main View Area */}
      <div data-tour-target="tour-simlab-stage" className="flex-1 overflow-y-auto min-w-0 pr-1">
        {activeView === 'p1-sim-references-aliasing' && (
          <InteractiveSimHost
            key="p1-sim-references-aliasing"
            simulation={simulationCatalog[0]}
            onMasteryEarned={onMasteryEarned}
          />
        )}

        {activeView === 'p1-sim-mutable-defaults' && (
          <InteractiveSimHost
            key="p1-sim-mutable-defaults"
            simulation={simulationCatalog[1]}
            onMasteryEarned={onMasteryEarned}
          />
        )}

        {activeView === 'p1-sim-shelf-lists' && <ShopShelfSim />}

        {activeView === 'p1-sim-hash-maps' && <PriceTagHashSim />}

        {activeView === 'p1-sim-robot-grid' && <CodeRobotSim />}

        {activeView === 'big-o-playground' && <BigOPlayground />}

        {activeView === 'custom-code' && (
          <div className="space-y-4">
            <div className="p-3 bg-surface-panel-alt rounded-xl border border-surface-border space-y-2">
              <span className="text-xs font-code font-bold text-text-primary">
                Custom Python Code Input
              </span>
              <textarea
                value={customCode}
                onChange={(e) => setCustomCode(e.target.value)}
                rows={4}
                className="w-full p-2.5 rounded-lg bg-surface-desktop border border-surface-border font-code text-xs text-text-primary focus:outline-none focus:border-led-cyan"
                placeholder="Write Python code here to trace..."
              />
            </div>
            <InteractiveSimHost
              key={customCode}
              simulation={customSimDef}
              onMasteryEarned={onMasteryEarned}
            />
          </div>
        )}
      </div>
    </div>
  );
}
