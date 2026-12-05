import { useState } from 'react';
import { Activity, Database } from 'lucide-react';
import { ServerLoadSimulator } from './ServerLoadSimulator';
import { SqliteExplorer } from './SqliteExplorer';

export interface TelemetryConsoleProps {
  tourTab?: 'load' | 'sqlite';
  onTabChange?: () => void;
}

export function TelemetryConsole({ tourTab, onTabChange }: TelemetryConsoleProps) {
  const [activeTab, setActiveTab] = useState<'load' | 'sqlite'>('load');
  const effectiveTab = tourTab ?? activeTab;

  const selectTab = (tab: 'load' | 'sqlite') => {
    setActiveTab(tab);
    onTabChange?.();
  };

  return (
    <div data-tour-target="tour-telemetry-stage" className="space-y-4">
      {/* Top Tab Bar */}
      <div
        data-tour-target="tour-telemetry-tabs"
        className="flex items-center gap-2 p-1 bg-surface-desktop border border-surface-border rounded-xl"
      >
        <button
          onClick={() => selectTab('load')}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-code transition-all ${
            effectiveTab === 'load'
              ? 'bg-led-cyan text-text-inverse font-bold shadow-sm shadow-led-cyan/20'
              : 'text-text-secondary hover:text-text-primary hover:bg-surface-panel-alt'
          }`}
        >
          <Activity className="w-3.5 h-3.5" />
          <span>Server Load & Incident Simulator</span>
        </button>

        <button
          onClick={() => selectTab('sqlite')}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-code transition-all ${
            effectiveTab === 'sqlite'
              ? 'bg-led-cyan text-text-inverse font-bold shadow-sm shadow-led-cyan/20'
              : 'text-text-secondary hover:text-text-primary hover:bg-surface-panel-alt'
          }`}
        >
          <Database className="w-3.5 h-3.5" />
          <span>SQLite Explorer & EXPLAIN QUERY PLAN</span>
        </button>
      </div>

      {/* Main Tab Content */}
      {effectiveTab === 'load' ? <ServerLoadSimulator /> : <SqliteExplorer />}
    </div>
  );
}
