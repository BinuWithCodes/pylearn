// Runtime types for Python Simulation Lab (PySimLab) & sys.settrace visualizer

import type { WorkerMessageId } from './types';

export type TraceEvent = 'line' | 'call' | 'return' | 'exception';

export type HeapObjectType =
  | 'list'
  | 'dict'
  | 'set'
  | 'tuple'
  | 'custom'
  | 'str'
  | 'int'
  | 'float'
  | 'bool'
  | 'None';

export interface HeapElement {
  key?: string;
  value: string | number;
  targetHeapId?: number;
}

export interface HeapValue {
  id: number; // id(obj) in Python runtime
  type: HeapObjectType;
  repr: string;
  elements?: HeapElement[];
  isHighlighted?: boolean;
}

export interface ScopeVariable {
  name: string;
  type: string;
  repr: string;
  isPointer: boolean;
  targetHeapId?: number;
  changed?: boolean;
}

export interface CallStackFrame {
  id: string;
  funcName: string;
  line: number;
  filename: string;
  variables: Record<string, ScopeVariable>;
}

export interface TraceFrame {
  step: number;
  line: number;
  event: TraceEvent;
  funcName: string;
  callStack: CallStackFrame[];
  heap: Record<number, HeapValue>;
  stdout: string;
  deltaDescription?: string;
}

export interface TraceResult {
  frames: TraceFrame[];
  totalSteps: number;
  truncated: boolean;
  infiniteLoopDetected: boolean;
  executionTimeMs: number;
  error?: {
    type: string;
    message: string;
    line?: number;
  };
}

export interface TraceCodeRequest {
  id: WorkerMessageId;
  type: 'TRACE_CODE';
  code: string;
  maxSteps?: number;
  timeoutMs?: number;
}

export interface TraceResponse {
  id: WorkerMessageId;
  type: 'TRACE_RESULT';
  result: TraceResult;
}
