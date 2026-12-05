import { useState } from 'react';
import { Network, Layers, Code2, CheckCircle2, AlertTriangle } from 'lucide-react';
import { BlueprintWorkbench } from './BlueprintWorkbench';
import type { ParsonsBlock, WiringBlock, WiringConnection } from '../../content/types';
import type { BilingualString } from '../../i18n/types';

interface SandboxBlueprint {
  id: string;
  phase: string;
  mode: 'parsons' | 'wiring';
  title: BilingualString;
  prompt: BilingualString;
  parsons?: {
    scrambledBlocks: ParsonsBlock[];
    canonicalOrder: string[];
    requiredIndents?: Record<string, number>;
  };
  wiring?: {
    blocks: WiringBlock[];
    correctConnections: WiringConnection[];
  };
}

const SANDBOX_BLUEPRINTS: SandboxBlueprint[] = [
  {
    id: 'bp-p2-http-pipeline',
    phase: 'P2',
    mode: 'wiring',
    title: {
      en: 'Kadai v0.2: Raw HTTP Request Lifecycle',
      ta: 'Kadai v0.2: Raw HTTP Request Pipeline Wiring',
    },
    prompt: {
      en: 'Wire a customer checkout request from Mobile Client through DNS/TLS Gateway and Router to the Order Handler and Storage.',
      ta: 'Customer checkout request-a Mobile Client-la irundhu Gateway, Router, Handler, Storage-kku connect pannunga.',
    },
    wiring: {
      blocks: [
        { id: 'client', label: 'Kadai Mobile Client', type: 'client' },
        { id: 'gateway', label: 'TLS + Reverse Proxy', type: 'gateway' },
        { id: 'router', label: 'HTTP Route Parser', type: 'middleware' },
        { id: 'handler', label: 'Checkout Handler', type: 'handler' },
        { id: 'store', label: 'orders.json / SQLite', type: 'database' },
      ],
      correctConnections: [
        { from: 'client', to: 'gateway' },
        { from: 'gateway', to: 'router' },
        { from: 'router', to: 'handler' },
        { from: 'handler', to: 'store' },
      ],
    },
  },
  {
    id: 'bp-p3-fastapi-middleware',
    phase: 'P3',
    mode: 'wiring',
    title: {
      en: 'Kadai v1.0: FastAPI Auth, Pydantic & DI Graph',
      ta: 'Kadai v1.0: FastAPI Middleware & Validation Wiring',
    },
    prompt: {
      en: 'Wire incoming API traffic through Rate Limiter Middleware, Pydantic Schema Guard, FastAPI Route, and Depends(get_db).',
      ta: 'API request-a Rate Limiter, Pydantic Guard, FastAPI Route, apram Depends(get_db)-kku wire pannunga.',
    },
    wiring: {
      blocks: [
        { id: 'api-client', label: 'REST Client (POST /orders)', type: 'client' },
        { id: 'ratelimit', label: 'Rate Limit Middleware', type: 'middleware' },
        { id: 'pydantic', label: 'Pydantic Validator (422)', type: 'gateway' },
        { id: 'route', label: 'FastAPI Endpoint', type: 'handler' },
        { id: 'di-db', label: 'Depends(get_db)', type: 'database' },
      ],
      correctConnections: [
        { from: 'api-client', to: 'ratelimit' },
        { from: 'ratelimit', to: 'pydantic' },
        { from: 'pydantic', to: 'route' },
        { from: 'route', to: 'di-db' },
      ],
    },
  },
  {
    id: 'bp-p1-sentinel-parsons',
    phase: 'P1',
    mode: 'parsons',
    title: {
      en: 'Kadai v0.1: Sentinel None Cart Guard',
      ta: 'Kadai v0.1: Safe Cart Function Assembly',
    },
    prompt: {
      en: 'Unscramble and indent the safe cart builder function to eliminate shared mutable defaults.',
      ta: 'Shared mutable list bug illaama safe cart function-a order & indent pannunga.',
    },
    parsons: {
      scrambledBlocks: [
        { id: 's1', code: 'def add_to_cart(item: str, cart=None):', defaultIndent: 0 },
        { id: 's2', code: 'if cart is None:', defaultIndent: 0 },
        { id: 's3', code: 'cart = []', defaultIndent: 0 },
        { id: 's4', code: 'cart.append(item)', defaultIndent: 0 },
        { id: 's5', code: 'return cart', defaultIndent: 0 },
      ],
      canonicalOrder: ['s1', 's2', 's3', 's4', 's5'],
      requiredIndents: { s1: 0, s2: 1, s3: 2, s4: 1, s5: 1 },
    },
  },
];

export function BlueprintSandboxApp() {
  const [selectedId, setSelectedId] = useState<string>(SANDBOX_BLUEPRINTS[0].id);
  const [statusByBp, setStatusByBp] = useState<Record<string, 'idle' | 'passed' | 'retry'>>({});

  const active = SANDBOX_BLUEPRINTS.find((b) => b.id === selectedId) ?? SANDBOX_BLUEPRINTS[0];
  const currentStatus = statusByBp[active.id] ?? 'idle';

  return (
    <div data-tour-target="tour-blueprint-stage" className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-surface-border">
        <div className="flex items-center gap-2">
          <Network className="w-5 h-5 text-led-cyan" />
          <div>
            <h2 className="text-sm font-bold text-text-primary">
              Blueprint Workbench — Architecture Wiring & Parsons Lab
            </h2>
            <p className="text-xs text-text-secondary">
              Wire Kadai backend pipelines or assemble indented Python blocks using mouse or keyboard
            </p>
          </div>
        </div>
      </div>

      {/* Blueprint Selector */}
      <div className="flex flex-wrap gap-2">
        {SANDBOX_BLUEPRINTS.map((bp) => {
          const isSelected = bp.id === active.id;
          const isDone = statusByBp[bp.id] === 'passed';
          return (
            <button
              key={bp.id}
              type="button"
              onClick={() => setSelectedId(bp.id)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-code transition-colors ${
                isSelected
                  ? 'bg-led-cyan/15 border-led-cyan text-led-cyan font-bold'
                  : 'bg-surface-panel-alt border-surface-border text-text-secondary hover:text-text-primary'
              }`}
            >
              {bp.mode === 'wiring' ? <Layers className="w-3.5 h-3.5" /> : <Code2 className="w-3.5 h-3.5" />}
              <span>[{bp.phase}] {bp.title.en}</span>
              {isDone && <CheckCircle2 className="w-3.5 h-3.5 text-led-emerald" />}
            </button>
          );
        })}
      </div>

      {/* Interactive Workbench */}
      {active.mode === 'wiring' && active.wiring && (
        <BlueprintWorkbench
          key={active.id}
          mode="wiring"
          wiringConfig={{
            prompt: active.prompt,
            blocks: active.wiring.blocks,
            correctConnections: active.wiring.correctConnections,
            onSuccess: () => setStatusByBp((prev) => ({ ...prev, [active.id]: 'passed' })),
            onAttemptFail: () => setStatusByBp((prev) => ({ ...prev, [active.id]: 'retry' })),
          }}
        />
      )}

      {active.mode === 'parsons' && active.parsons && (
        <BlueprintWorkbench
          key={active.id}
          mode="parsons"
          parsonsConfig={{
            prompt: active.prompt,
            scrambledBlocks: active.parsons.scrambledBlocks,
            canonicalOrder: active.parsons.canonicalOrder,
            requiredIndents: active.parsons.requiredIndents,
            onSuccess: () => setStatusByBp((prev) => ({ ...prev, [active.id]: 'passed' })),
            onAttemptFail: () => setStatusByBp((prev) => ({ ...prev, [active.id]: 'retry' })),
          }}
        />
      )}

      {currentStatus === 'passed' && (
        <div className="p-3 rounded-xl bg-led-emerald/10 border border-led-emerald/40 flex items-center gap-2 text-xs font-code text-led-emerald">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>Blueprint verified cleanly! Architecture flow is production-ready.</span>
        </div>
      )}

      {currentStatus === 'retry' && (
        <div className="p-3 rounded-xl bg-led-amber/10 border border-led-amber/40 flex items-center gap-2 text-xs font-code text-led-amber">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>Not yet — trace the request path or check block order and indentation, then verify again.</span>
        </div>
      )}
    </div>
  );
}
