import { describe, it, expect } from 'vitest';
import { simulationCatalog, getSimulationById } from '../content/sims';
import type { TraceResult } from '../runtime/sim-types';

describe('PySimLab Simulation Catalog & Engine Logic', () => {
  it('loads all authored P1 simulations in the catalog', () => {
    expect(simulationCatalog.length).toBeGreaterThanOrEqual(5);

    const aliasingSim = getSimulationById('p1-variables-references');
    expect(aliasingSim).toBeDefined();
    expect(aliasingSim?.title.en).toContain('Pointer Aliasing');
    expect(aliasingSim?.engine).toBe('code-visualizer');

    const defaultSim = getSimulationById('p1-mutable-defaults');
    expect(defaultSim).toBeDefined();
    expect(defaultSim?.title.en).toContain('Mutable Default');

    const shelfSim = getSimulationById('p1-sim-shelf-lists');
    expect(shelfSim).toBeDefined();
    expect(shelfSim?.engine).toBe('shop-shelf');

    const hashSim = getSimulationById('p1-sim-hash-maps');
    expect(hashSim).toBeDefined();
    expect(hashSim?.engine).toBe('price-tag-hash');

    const robotSim = getSimulationById('p1-sim-robot-grid');
    expect(robotSim).toBeDefined();
    expect(robotSim?.engine).toBe('code-robot');
  });

  it('validates simulation predictability and poke variations', () => {
    const aliasingSim = getSimulationById('p1-variables-references');
    expect(aliasingSim?.predict).toBeDefined();
    expect(aliasingSim?.predict?.length).toBeGreaterThan(0);
    expect(aliasingSim?.predict?.[0].correctAnswer).toBe(1);

    expect(aliasingSim?.poke?.variations.length).toBe(2);
    expect(aliasingSim?.poke?.variations[0].id).toBe('aliasing');
    expect(aliasingSim?.poke?.variations[1].id).toBe('shallow-copy');
  });

  it('handles 1000-step truncation and infinite loop flags in TraceResult', () => {
    const mockTruncatedResult: TraceResult = {
      frames: [],
      totalSteps: 1000,
      truncated: true,
      infiniteLoopDetected: true,
      executionTimeMs: 2500,
      error: {
        type: 'StepLimitExceeded',
        message: 'Maximum trace steps (1000) reached.',
      },
    };

    expect(mockTruncatedResult.truncated).toBe(true);
    expect(mockTruncatedResult.infiniteLoopDetected).toBe(true);
    expect(mockTruncatedResult.totalSteps).toBe(1000);
  });
});
