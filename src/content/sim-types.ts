import type { BilingualString } from '../i18n/types';

export type SimMode = 'watch' | 'predict' | 'poke' | 'break' | 'build';

export type SimEngine =
  | 'code-visualizer'
  | 'shop-shelf'
  | 'price-tag-hash'
  | 'code-robot'
  | 'big-o';

export interface PredictChallenge {
  atStepOrLine: number;
  question: BilingualString;
  options: BilingualString[];
  correctAnswer: number;
  feedback: BilingualString;
}

export interface PokeVariation {
  id: string;
  label: BilingualString;
  codeSnippet: string;
  explanation: BilingualString;
}

export interface BreakChallenge {
  buggyCode: string;
  defectLine: number;
  defectExplanation: BilingualString;
  fixedCode: string;
}

export interface BuildChallenge {
  goal: BilingualString;
  starterCode: string;
  targetStateCheck: string; // Python verification code returning True
  successMessage: BilingualString;
}

export interface PySimDef {
  id: string;
  conceptId: string;
  aliases?: string[];
  engine: SimEngine;
  title: BilingualString;
  subtitle: BilingualString;
  initialMode: SimMode;
  code: string;
  maxTraceSteps?: number;
  kadaiAnalogy: BilingualString;
  predict?: PredictChallenge[];
  poke?: {
    variations: PokeVariation[];
    editableLines?: number[];
  };
  breakIt?: BreakChallenge;
  buildIt?: BuildChallenge;
  evidenceLockerEntry?: string;
}
