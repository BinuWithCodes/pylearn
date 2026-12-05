import type { LoadMitigations, LoadSimulationState } from './types';

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * Math.max(0, Math.min(1, t));
}

export function computeLoadState(
  multiplier: number,
  mitigations: LoadMitigations = {}
): LoadSimulationState {
  const m = Math.max(1, Math.min(100, multiplier));

  let rps: number;
  let baseLatency: number;
  let basePool: number;
  let baseQueue: number;
  let baseLag: number;

  if (m <= 10) {
    const t = (m - 1) / 9;
    rps = Math.round(lerp(50, 520, t));
    baseLatency = Math.round(lerp(12, 85, t));
    basePool = Math.round(lerp(3, 17, t));
    baseQueue = Math.round(lerp(0, 38, t));
    baseLag = Math.round(lerp(2, 45, t));
  } else {
    const t = (m - 10) / 90;
    rps = Math.round(lerp(520, 5200, t));
    baseLatency = Math.round(lerp(85, 1450, Math.pow(t, 1.35)));
    basePool = Math.min(20, Math.round(lerp(17, 20, Math.min(1, t * 2.2))));
    baseQueue = Math.round(lerp(38, 840, Math.pow(t, 1.25)));
    baseLag = Math.round(lerp(45, 850, Math.pow(t, 1.2)));
  }

  const dbPoolMax = mitigations.poolBouncer ? 60 : 20;

  let effectivePoolLoad = basePool;
  if (mitigations.redisCache) {
    effectivePoolLoad = Math.max(1, Math.round(effectivePoolLoad * 0.35));
    baseLatency = Math.max(8, Math.round(baseLatency * 0.25));
    baseQueue = Math.round(baseQueue * 0.2);
  }
  if (mitigations.poolBouncer) {
    effectivePoolLoad = Math.min(dbPoolMax, Math.round(effectivePoolLoad * 1.45));
    baseLatency = Math.max(10, Math.round(baseLatency * 0.55));
    baseQueue = Math.round(baseQueue * 0.45);
  }
  if (mitigations.readReplica) {
    effectivePoolLoad = Math.max(1, Math.round(effectivePoolLoad * 0.65));
    baseLag = Math.max(2, Math.round(baseLag * 0.28));
    baseLatency = Math.max(8, Math.round(baseLatency * 0.72));
  }

  const dbPoolActive = Math.min(dbPoolMax, effectivePoolLoad);
  const saturation = dbPoolActive / dbPoolMax;

  let droppedRequestsPercent = 0;
  let circuitBreakerStatus: 'closed' | 'half-open' | 'tripped' = 'closed';

  if (m >= 60 && saturation >= 0.95 && !mitigations.redisCache && !mitigations.poolBouncer) {
    circuitBreakerStatus = 'tripped';
    const overRatio = (m - 50) / 50;
    droppedRequestsPercent = Number((42.5 * Math.min(1, overRatio)).toFixed(1));
  } else if (saturation >= 0.85) {
    if (mitigations.circuitBreaker) {
      circuitBreakerStatus = 'half-open';
      droppedRequestsPercent = Number((saturation * 8).toFixed(1));
    } else if (m >= 80) {
      circuitBreakerStatus = 'tripped';
      droppedRequestsPercent = Number(((saturation - 0.7) * 50).toFixed(1));
    }
  }

  if (mitigations.rateLimiter && m > 25) {
    baseQueue = Math.round(baseQueue * 0.45);
    baseLatency = Math.round(baseLatency * 0.7);
    if (circuitBreakerStatus === 'tripped') {
      circuitBreakerStatus = 'half-open';
    }
    droppedRequestsPercent = Math.min(droppedRequestsPercent || 5.0, 12.0);
  }

  const cacheHitRatePercent = mitigations.redisCache ? 88 : 0;

  return {
    trafficMultiplier: m,
    requestsPerSecond: rps,
    p95LatencyMs: baseLatency,
    dbPoolActive,
    dbPoolMax,
    queueDepth: baseQueue,
    circuitBreakerStatus,
    replicationLagMs: baseLag,
    droppedRequestsPercent,
    cacheHitRatePercent,
  };
}
