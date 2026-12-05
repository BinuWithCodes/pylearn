import type { StepIndex } from '../content/types';
import type { MissionAction, MissionState } from './types';
import { calculateMasteryScore } from './scoring';

export function createInitialMissionState(nodeId: string): MissionState {
  return {
    nodeId,
    currentStepIndex: 0,
    completedSteps: [],
    predictChoice: null,
    predictAttempted: false,
    parsonsOrder: [],
    parsonsIndents: {},
    parsonsPassed: false,
    gapAnswers: {},
    gapPassed: false,
    explainAnswer: '',
    explainConfidence: 3,
    explainSelfChecked: false,
    masteryChoice: null,
    masteryAttempted: false,
    masteryScore: 0,
    isMastered: false,
    notYetTriggered: false,
    notYetStep: null,
    hintsUsedCount: 0,
    totalAttempts: 1,
    startedAt: new Date().toISOString(),
    completedAt: null,
  };
}

export function missionReducer(state: MissionState, action: MissionAction): MissionState {
  switch (action.type) {
    case 'NEXT_STEP': {
      const nextIndex = Math.min(state.currentStepIndex + 1, 7) as StepIndex;
      const completed = Array.from(new Set([...state.completedSteps, state.currentStepIndex]));
      return {
        ...state,
        currentStepIndex: nextIndex,
        completedSteps: completed,
        notYetTriggered: false,
        notYetStep: null,
      };
    }

    case 'PREV_STEP': {
      const prevIndex = Math.max(state.currentStepIndex - 1, 0) as StepIndex;
      return {
        ...state,
        currentStepIndex: prevIndex,
        notYetTriggered: false,
        notYetStep: null,
      };
    }

    case 'GO_TO_STEP': {
      // Allow navigation to any previously visited step or current + 1
      if (action.stepIndex <= Math.max(...state.completedSteps, 0) + 1) {
        return {
          ...state,
          currentStepIndex: action.stepIndex,
          notYetTriggered: false,
          notYetStep: null,
        };
      }
      return state;
    }

    case 'RECORD_PREDICT': {
      const completed = action.isCorrect
        ? Array.from(new Set([...state.completedSteps, 1]))
        : state.completedSteps;

      return {
        ...state,
        predictChoice: action.choice,
        predictAttempted: true,
        completedSteps: completed,
        notYetTriggered: !action.isCorrect,
        notYetStep: !action.isCorrect ? 1 : null,
      };
    }

    case 'UPDATE_PARSONS': {
      const completed = action.isCorrect
        ? Array.from(new Set([...state.completedSteps, 3]))
        : state.completedSteps;

      return {
        ...state,
        parsonsOrder: action.order,
        parsonsIndents: action.indents,
        parsonsPassed: action.isCorrect,
        completedSteps: completed,
        notYetTriggered: !action.isCorrect,
        notYetStep: !action.isCorrect ? 3 : null,
      };
    }

    case 'UPDATE_GAP': {
      const completed = action.isCorrect
        ? Array.from(new Set([...state.completedSteps, 4]))
        : state.completedSteps;

      return {
        ...state,
        gapAnswers: action.answers,
        gapPassed: action.isCorrect,
        completedSteps: completed,
        notYetTriggered: !action.isCorrect,
        notYetStep: !action.isCorrect ? 4 : null,
      };
    }

    case 'UPDATE_EXPLAIN': {
      return {
        ...state,
        explainAnswer: action.text,
        explainConfidence: action.confidence,
        explainSelfChecked: action.selfChecked,
        completedSteps: action.selfChecked
          ? Array.from(new Set([...state.completedSteps, 5]))
          : state.completedSteps,
      };
    }

    case 'RECORD_MASTERY': {
      const report = calculateMasteryScore({
        attempts: state.totalAttempts,
        hintsUsed: state.hintsUsedCount,
        isFirstAttemptSuccess: action.isCorrect && state.totalAttempts === 1,
        passMark: action.passMark,
      });

      const completed = action.isCorrect && report.passed
        ? Array.from(new Set([...state.completedSteps, 6]))
        : state.completedSteps;

      return {
        ...state,
        masteryChoice: action.choice,
        masteryAttempted: true,
        masteryScore: report.score,
        isMastered: report.passed,
        completedSteps: completed,
        notYetTriggered: !report.passed,
        notYetStep: !report.passed ? 6 : null,
        totalAttempts: action.isCorrect ? state.totalAttempts : state.totalAttempts + 1,
        completedAt: report.passed ? new Date().toISOString() : null,
      };
    }

    case 'USE_HINT': {
      return {
        ...state,
        hintsUsedCount: state.hintsUsedCount + 1,
      };
    }

    case 'TRIGGER_NOT_YET': {
      return {
        ...state,
        notYetTriggered: true,
        notYetStep: action.step,
      };
    }

    case 'DISMISS_NOT_YET': {
      return {
        ...state,
        notYetTriggered: false,
        notYetStep: null,
      };
    }

    case 'RESET_MISSION': {
      return createInitialMissionState(state.nodeId);
    }

    default:
      return state;
  }
}
