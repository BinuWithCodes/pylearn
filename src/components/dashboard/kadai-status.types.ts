import type { BilingualString } from '../../i18n/types';

export type KadaiStage =
  | 'cli-script'
  | 'raw-http'
  | 'fastapi'
  | 'sqlite-sqlalchemy'
  | 'django'
  | 'auth-multi-role'
  | 'tested'
  | 'async-cached'
  | 'containerized'
  | 'clean-ai'
  | 'distributed';

export interface ArchitectureBlock {
  name: string;
  type: 'client' | 'gateway' | 'app' | 'database' | 'cache' | 'queue' | 'ai';
  status: 'active' | 'in-progress' | 'planned';
}

export interface KadaiStageConfig {
  stage: KadaiStage;
  version: string;
  label: BilingualString;
  description: BilingualString;
  health: 'healthy' | 'warning' | 'incident';
  topology: ArchitectureBlock[];
}
