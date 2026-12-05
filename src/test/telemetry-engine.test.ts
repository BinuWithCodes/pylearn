import { describe, it, expect } from 'vitest';
import { computeLoadState } from '../components/telemetry/load-engine';

describe('Telemetry & Load Simulation Engine', () => {
  it('computes nominal metrics for 1x traffic', () => {
    const state = computeLoadState(1);
    expect(state.trafficMultiplier).toBe(1);
    expect(state.requestsPerSecond).toBe(50);
    expect(state.p95LatencyMs).toBeLessThanOrEqual(20);
    expect(state.dbPoolActive).toBeLessThan(state.dbPoolMax);
    expect(state.circuitBreakerStatus).toBe('closed');
    expect(state.droppedRequestsPercent).toBe(0);
  });

  it('computes heavy load metrics for 10x traffic', () => {
    const state = computeLoadState(10);
    expect(state.trafficMultiplier).toBe(10);
    expect(state.requestsPerSecond).toBeGreaterThan(500);
    expect(state.p95LatencyMs).toBeGreaterThan(50);
    expect(state.dbPoolActive).toBe(17);
    expect(state.circuitBreakerStatus).toBe('closed');
  });

  it('trips circuit breaker and saturates pool under 100x Diwali traffic', () => {
    const state = computeLoadState(100);
    expect(state.trafficMultiplier).toBe(100);
    expect(state.requestsPerSecond).toBeGreaterThan(5000);
    expect(state.p95LatencyMs).toBeGreaterThan(1000);
    expect(state.dbPoolActive).toBe(state.dbPoolMax); // 100% saturated
    expect(state.circuitBreakerStatus).toBe('tripped');
    expect(state.droppedRequestsPercent).toBeGreaterThan(40);
  });

  it('supports continuous traffic slider and architectural mitigations', () => {
    const unmitigated = computeLoadState(55);
    const mitigated = computeLoadState(55, {
      redisCache: true,
      poolBouncer: true,
      readReplica: true,
    });
    expect(mitigated.p95LatencyMs).toBeLessThan(unmitigated.p95LatencyMs);
    expect(mitigated.cacheHitRatePercent).toBe(88);
    expect(mitigated.dbPoolMax).toBe(60);
    expect(mitigated.droppedRequestsPercent).toBe(0);
  });
});
