export interface QueryPlanResult {
  selectId: number;
  order: number;
  from: number;
  detail: string;
  isScan: boolean;
  isIndex: boolean;
}

export interface SqliteQueryResult {
  columns: string[];
  rows: (string | number | null)[][];
  rowCount: number;
  executionTimeMs: number;
  queryPlan?: QueryPlanResult[];
  error?: string;
}

export interface LoadMitigations {
  redisCache?: boolean;
  poolBouncer?: boolean;
  readReplica?: boolean;
  rateLimiter?: boolean;
  circuitBreaker?: boolean;
}

export interface LoadSimulationState {
  trafficMultiplier: number;
  requestsPerSecond: number;
  p95LatencyMs: number;
  dbPoolActive: number;
  dbPoolMax: number;
  queueDepth: number;
  circuitBreakerStatus: 'closed' | 'half-open' | 'tripped';
  replicationLagMs: number;
  droppedRequestsPercent: number;
  cacheHitRatePercent: number;
}
