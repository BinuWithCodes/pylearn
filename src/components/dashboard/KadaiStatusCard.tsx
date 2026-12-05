import { Server, ArrowRight, Database, Terminal, Shield, Cpu, Activity } from 'lucide-react';
import { useLanguage } from '../../i18n';
import { ui } from '../../i18n/strings/ui';
import { LEDIndicator } from '../ui';
import type { KadaiStage, KadaiStageConfig } from './kadai-status.types';
import type { PhaseId } from '../../storage/adapter';

interface KadaiStatusCardProps {
  currentPhase: PhaseId;
  onOpenTelemetry?: () => void;
}

const stageConfigMap: Record<KadaiStage, KadaiStageConfig> = {
  'cli-script': {
    stage: 'cli-script',
    version: 'v0.1-cli',
    label: ui.kadai.stages['cli-script'].label,
    description: ui.kadai.stages['cli-script'].description,
    health: 'healthy',
    topology: [
      { name: 'Terminal Shell', type: 'client', status: 'active' },
      { name: 'kadai_cli.py', type: 'app', status: 'active' },
      { name: 'inventory.json', type: 'database', status: 'active' },
    ],
  },
  'raw-http': {
    stage: 'raw-http',
    version: 'v0.2-raw-http',
    label: ui.kadai.stages['raw-http'].label,
    description: ui.kadai.stages['raw-http'].description,
    health: 'healthy',
    topology: [
      { name: 'HTTP Client', type: 'client', status: 'active' },
      { name: 'Socket Server', type: 'gateway', status: 'active' },
      { name: 'kadai_http.py', type: 'app', status: 'active' },
    ],
  },
  fastapi: {
    stage: 'fastapi',
    version: 'v1.0-fastapi',
    label: ui.kadai.stages.fastapi.label,
    description: ui.kadai.stages.fastapi.description,
    health: 'healthy',
    topology: [
      { name: 'REST Client', type: 'client', status: 'active' },
      { name: 'FastAPI Router', type: 'gateway', status: 'active' },
      { name: 'Pydantic Models', type: 'app', status: 'active' },
      { name: 'Catalog Store', type: 'database', status: 'active' },
    ],
  },
  'sqlite-sqlalchemy': {
    stage: 'sqlite-sqlalchemy',
    version: 'v1.1-sqlite',
    label: ui.kadai.stages['sqlite-sqlalchemy'].label,
    description: ui.kadai.stages['sqlite-sqlalchemy'].description,
    health: 'healthy',
    topology: [
      { name: 'FastAPI', type: 'app', status: 'active' },
      { name: 'SQLAlchemy ORM', type: 'gateway', status: 'active' },
      { name: 'SQLite DB', type: 'database', status: 'active' },
    ],
  },
  django: {
    stage: 'django',
    version: 'v2.0-django',
    label: ui.kadai.stages.django.label,
    description: ui.kadai.stages.django.description,
    health: 'healthy',
    topology: [
      { name: 'DRF Router', type: 'gateway', status: 'active' },
      { name: 'Django ORM', type: 'app', status: 'active' },
      { name: 'PostgreSQL', type: 'database', status: 'active' },
    ],
  },
  'auth-multi-role': {
    stage: 'auth-multi-role',
    version: 'v2.1-auth',
    label: ui.kadai.stages['auth-multi-role'].label,
    description: ui.kadai.stages['auth-multi-role'].description,
    health: 'healthy',
    topology: [
      { name: 'JWT Middleware', type: 'gateway', status: 'active' },
      { name: 'RBAC Engine', type: 'app', status: 'active' },
      { name: 'User Store', type: 'database', status: 'active' },
    ],
  },
  tested: {
    stage: 'tested',
    version: 'v2.2-tested',
    label: ui.kadai.stages.tested.label,
    description: ui.kadai.stages.tested.description,
    health: 'healthy',
    topology: [
      { name: 'pytest Suite (85%+)', type: 'app', status: 'active' },
      { name: 'Contract Mocks', type: 'gateway', status: 'active' },
      { name: 'SQLite Fixtures', type: 'database', status: 'active' },
    ],
  },
  'async-cached': {
    stage: 'async-cached',
    version: 'v3.0-async',
    label: ui.kadai.stages['async-cached'].label,
    description: ui.kadai.stages['async-cached'].description,
    health: 'healthy',
    topology: [
      { name: 'asyncio Loop', type: 'app', status: 'active' },
      { name: 'Redis Cache', type: 'cache', status: 'active' },
      { name: 'Celery Queue', type: 'queue', status: 'active' },
    ],
  },
  containerized: {
    stage: 'containerized',
    version: 'v3.1-docker',
    label: ui.kadai.stages.containerized.label,
    description: ui.kadai.stages.containerized.description,
    health: 'healthy',
    topology: [
      { name: 'Docker Compose', type: 'gateway', status: 'active' },
      { name: 'FastAPI Container', type: 'app', status: 'active' },
      { name: 'Prometheus / OTel', type: 'client', status: 'active' },
    ],
  },
  'clean-ai': {
    stage: 'clean-ai',
    version: 'v3.2-clean-ai',
    label: ui.kadai.stages['clean-ai'].label,
    description: ui.kadai.stages['clean-ai'].description,
    health: 'healthy',
    topology: [
      { name: 'Hexagonal Domain', type: 'app', status: 'active' },
      { name: 'AI Shopping Bot', type: 'ai', status: 'active' },
      { name: 'Circuit Breaker', type: 'gateway', status: 'active' },
    ],
  },
  distributed: {
    stage: 'distributed',
    version: 'v4.0-distributed',
    label: ui.kadai.stages.distributed.label,
    description: ui.kadai.stages.distributed.description,
    health: 'healthy',
    topology: [
      { name: 'L7 Load Balancer', type: 'gateway', status: 'active' },
      { name: 'Sharded Backends', type: 'app', status: 'active' },
      { name: 'Replicated DB Cluster', type: 'database', status: 'active' },
    ],
  },
};

function phaseToStage(phase: PhaseId): KadaiStage {
  switch (phase) {
    case 'P0':
    case 'P1':
      return 'cli-script';
    case 'P2':
      return 'raw-http';
    case 'P3':
      return 'fastapi';
    case 'P4':
      return 'sqlite-sqlalchemy';
    case 'P5':
      return 'django';
    case 'P6':
      return 'auth-multi-role';
    case 'P7':
      return 'tested';
    case 'P8':
      return 'async-cached';
    case 'P9':
      return 'containerized';
    case 'P10':
      return 'clean-ai';
    case 'P11':
    case 'P12':
      return 'distributed';
    default:
      return 'cli-script';
  }
}

export function KadaiStatusCard({ currentPhase, onOpenTelemetry }: KadaiStatusCardProps) {
  const { t } = useLanguage();
  const stage = phaseToStage(currentPhase);
  const config = stageConfigMap[stage];

  return (
    <section className="bg-surface-panel border border-surface-border rounded-lg overflow-hidden">
      {/* Header Strip */}
      <div className="px-4 py-3 border-b border-surface-border flex items-center justify-between bg-surface-panel-alt/50">
        <div className="flex items-center gap-2 min-w-0">
          <Server className="w-4 h-4 text-brand-copper shrink-0" />
          <h2 className="text-xs font-bold text-text-primary uppercase tracking-wider font-code">
            {t(ui.kadai.title)}
          </h2>
          <span className="font-code text-[10px] px-1.5 py-0.5 rounded bg-surface-panel border border-surface-border text-brand-copper">
            {config.version}
          </span>
        </div>

        <div className="flex items-center gap-1.5 text-[11px] font-code text-led-emerald shrink-0">
          <LEDIndicator color="emerald" size="sm" pulse />
          <span>{t(ui.kadai.health.healthy)}</span>
        </div>
      </div>

      {/* Live Topology Pipeline */}
      <div className="p-4 space-y-3">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-semibold text-text-primary">{t(config.label)}</span>
          {onOpenTelemetry && (
            <button
              type="button"
              onClick={onOpenTelemetry}
              className="inline-flex items-center gap-1 text-[11px] font-code text-led-cyan hover:underline"
            >
              <Activity className="w-3 h-3" />
              <span>Telemetry →</span>
            </button>
          )}
        </div>

        <div className="bg-surface-desktop/80 border border-surface-border rounded-md p-3 space-y-2">
          <div className="text-[10px] font-code uppercase tracking-wider text-text-muted">
            Active Architecture Schematic
          </div>
          <div className="flex flex-wrap items-center gap-1">
            {config.topology.map((block, i) => (
              <div key={block.name} className="inline-flex items-center gap-1 whitespace-nowrap">
                <div className="flex items-center gap-1 bg-surface-panel px-2 py-1 rounded border border-surface-border text-[11px] font-code">
                  {block.type === 'client' && <Terminal className="w-3 h-3 text-led-cyan shrink-0" />}
                  {block.type === 'app' && <Cpu className="w-3 h-3 text-led-emerald shrink-0" />}
                  {block.type === 'database' && <Database className="w-3 h-3 text-led-amber shrink-0" />}
                  {block.type === 'gateway' && <Server className="w-3 h-3 text-brand-copper shrink-0" />}
                  {block.type === 'ai' && <Shield className="w-3 h-3 text-led-violet shrink-0" />}
                  {(block.type === 'cache' || block.type === 'queue') && (
                    <Activity className="w-3 h-3 text-led-cyan shrink-0" />
                  )}
                  <span className="text-text-primary">{block.name}</span>
                </div>
                {i < config.topology.length - 1 && (
                  <ArrowRight className="w-3 h-3 text-text-muted shrink-0" />
                )}
              </div>
            ))}
          </div>
        </div>

        <p className="text-xs text-text-secondary leading-relaxed">{t(config.description)}</p>
      </div>
    </section>
  );
}
