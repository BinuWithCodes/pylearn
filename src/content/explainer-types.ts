import type { BilingualString } from '../i18n/types';

export type ExplainerSceneId =
  | 'git-commit-graph'
  | 'call-stack-heap'
  | 'traceback-anatomy'
  | 'dns-tcp-http'
  | 'middleware-onion'
  | 'fastapi-di-graph'
  | 'sql-btree-joins'
  | 'n-plus-one-explosion'
  | 'acid-locks'
  | 'jwt-session-flow'
  | 'asyncio-event-loop'
  | 'redis-cache-aside'
  | 'docker-layers'
  | 'cicd-pipeline'
  | 'server-load-scaling';

export interface ExplainerElement {
  id: string;
  type: 'box' | 'cylinder' | 'circle' | 'actor' | 'queue' | 'table';
  label: string;
  sublabel?: string;
  x: number; // Percentage (0 - 100)
  y: number; // Percentage (0 - 100)
  width?: number;
  height?: number;
  status?: 'idle' | 'active' | 'warning' | 'error' | 'success';
  badge?: string;
}

export interface ExplainerConnection {
  id: string;
  from: string;
  to: string;
  label?: string;
  animated?: boolean;
  pulseColor?: 'cyan' | 'emerald' | 'amber' | 'red';
  dotted?: boolean;
}

export interface ExplainerFrame {
  id: string;
  scene: string;
  title: BilingualString;
  caption: BilingualString;
  elements: ExplainerElement[];
  connections: ExplainerConnection[];
  highlightCode?: number[];
  whatChanged?: BilingualString;
  activeMetrics?: Record<string, string | number>;
}

export interface ExplainerDef {
  id: string;
  sceneId: ExplainerSceneId;
  aliases?: string[];
  title: BilingualString;
  subtitle: BilingualString;
  kadaiContext: BilingualString;
  frames: ExplainerFrame[];
  codeSnippet?: string;
  tryIt?: {
    paramName: string;
    label: BilingualString;
    defaultValue: string | number;
    options?: (string | number)[];
  };
  theaterTinkerCode?: string;
}
