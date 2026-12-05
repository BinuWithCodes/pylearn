import { describe, it, expect } from 'vitest';
import { createInitialMissionState, missionReducer } from '../engine/mission-engine';

describe('Mission Engine 8-Step State Machine', () => {
  it('creates clean initial mission state at step 0', () => {
    const state = createInitialMissionState('p0-terminal-basics');
    expect(state.nodeId).toBe('p0-terminal-basics');
    expect(state.currentStepIndex).toBe(0);
    expect(state.completedSteps).toEqual([]);
    expect(state.isMastered).toBe(false);
    expect(state.notYetTriggered).toBe(false);
  });

  it('progresses linearly through NEXT_STEP action', () => {
    let state = createInitialMissionState('p0-terminal-basics');
    state = missionReducer(state, { type: 'NEXT_STEP' });

    expect(state.currentStepIndex).toBe(1);
    expect(state.completedSteps).toContain(0);
  });

  it('triggers warm amber notYet state when predict fails', () => {
    let state = createInitialMissionState('p0-terminal-basics');
    state = missionReducer(state, { type: 'NEXT_STEP' }); // at step 1 (Predict)

    // Incorrect answer
    state = missionReducer(state, { type: 'RECORD_PREDICT', choice: 2, isCorrect: false });
    expect(state.notYetTriggered).toBe(true);
    expect(state.notYetStep).toBe(1);
    expect(state.completedSteps).not.toContain(1);

    // Dismiss or correct answer
    state = missionReducer(state, { type: 'RECORD_PREDICT', choice: 0, isCorrect: true });
    expect(state.notYetTriggered).toBe(false);
    expect(state.completedSteps).toContain(1);
  });

  it('records parsons assembly and indentation updates', () => {
    let state = createInitialMissionState('p1-mutable-defaults');
    state = missionReducer(state, {
      type: 'UPDATE_PARSONS',
      order: ['b1', 'b2', 'b3'],
      indents: { b1: 0, b2: 1, b3: 2 },
      isCorrect: true,
    });

    expect(state.parsonsPassed).toBe(true);
    expect(state.completedSteps).toContain(3);
  });

  it('clears mastery gate and calculates score', () => {
    let state = createInitialMissionState('p1-variables-references');
    state = missionReducer(state, {
      type: 'RECORD_MASTERY',
      choice: 0,
      isCorrect: true,
      passMark: 0.85,
    });

    expect(state.masteryScore).toBeGreaterThanOrEqual(0.85);
    expect(state.isMastered).toBe(true);
    expect(state.completedSteps).toContain(6);
    expect(state.completedAt).not.toBeNull();
  });
});
