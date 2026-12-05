import type { StepIndex } from '../content/types';

export type MissionStepId =
  | 'hook'
  | 'predict'
  | 'theater'
  | 'blueprint'
  | 'scaffold'
  | 'explain'
  | 'mastery'
  | 'recall';

export const STEP_IDS: readonly MissionStepId[] = [
  'hook',
  'predict',
  'theater',
  'blueprint',
  'scaffold',
  'explain',
  'mastery',
  'recall',
] as const;

export interface MissionState {
  nodeId: string;
  currentStepIndex: StepIndex; // 0 to 7
  completedSteps: number[]; // e.g. [0, 1, 2]
  predictChoice: number | null;
  predictAttempted: boolean;
  parsonsOrder: string[];
  parsonsIndents: Record<string, number>;
  parsonsPassed: boolean;
  gapAnswers: Record<string, string>;
  gapPassed: boolean;
  explainAnswer: string;
  explainConfidence: number; // 1 to 5
  explainSelfChecked: boolean;
  masteryChoice: number | null;
  masteryAttempted: boolean;
  masteryScore: number; // 0.0 to 1.0
  isMastered: boolean;
  notYetTriggered: boolean;
  notYetStep: StepIndex | null;
  hintsUsedCount: number;
  totalAttempts: number;
  startedAt: string;
  completedAt: string | null;
}

export type MissionAction =
  | { type: 'NEXT_STEP' }
  | { type: 'PREV_STEP' }
  | { type: 'GO_TO_STEP'; stepIndex: StepIndex }
  | { type: 'RECORD_PREDICT'; choice: number; isCorrect: boolean }
  | { type: 'UPDATE_PARSONS'; order: string[]; indents: Record<string, number>; isCorrect: boolean }
  | { type: 'UPDATE_GAP'; answers: Record<string, string>; isCorrect: boolean }
  | { type: 'UPDATE_EXPLAIN'; text: string; confidence: number; selfChecked: boolean }
  | { type: 'RECORD_MASTERY'; choice: number; isCorrect: boolean; passMark: number }
  | { type: 'USE_HINT' }
  | { type: 'TRIGGER_NOT_YET'; step: StepIndex }
  | { type: 'DISMISS_NOT_YET' }
  | { type: 'RESET_MISSION' };
