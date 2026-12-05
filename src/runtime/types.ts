// Pyodide Web Worker RPC Protocol Types

export type WorkerMessageId = string;

export interface InitRequest {
  id: WorkerMessageId;
  type: 'INIT';
  packages?: string[];
}

export interface RunCodeRequest {
  id: WorkerMessageId;
  type: 'RUN_CODE';
  code: string;
  timeoutMs?: number;
}

export interface RunTestsRequest {
  id: WorkerMessageId;
  type: 'RUN_TESTS';
  userCode: string;
  visibleTestCode: string;
  hiddenTestCode?: string;
}

export interface CheckAstRequest {
  id: WorkerMessageId;
  type: 'CHECK_AST';
  code: string;
  requiredNodes?: string[];
  forbiddenNodes?: string[];
}

import type { TraceCodeRequest, TraceResponse } from './sim-types';
export * from './sim-types';

export type WorkerRequest =
  | InitRequest
  | RunCodeRequest
  | RunTestsRequest
  | CheckAstRequest
  | TraceCodeRequest
  | BenchmarkComplexityRequest
  | SyncVfsRequest
  | RunAsgiRequest
  | RunSqlRequest;

export interface SyncVfsRequest {
  id: string;
  type: 'SYNC_VFS';
  files: Record<string, string>;
}

export interface SyncVfsResponse {
  id: string;
  type: 'SYNC_VFS_RESULT';
  fileCount: number;
  error?: string;
}

export interface RunAsgiRequest {
  id: string;
  type: 'RUN_ASGI_REQUEST';
  code?: string;
  entryModule?: string;
  method: string;
  path: string;
  headers?: Record<string, string>;
  bodyJson?: string;
}

export interface RunAsgiResponse {
  id: string;
  type: 'ASGI_RESULT';
  statusCode: number;
  headers: Record<string, string>;
  bodyText: string;
  durationMs: number;
  installedFastapiVersion?: string;
  stderr?: string;
  error?: string;
}

export interface RunSqlRequest {
  id: string;
  type: 'RUN_SQL';
  sql: string;
  dbPath?: string;
}

export interface RunSqlResponse {
  id: string;
  type: 'SQL_RESULT';
  columns: string[];
  rows: unknown[][];
  queryPlan: string[];
  durationMs: number;
  error?: string;
}

export interface BenchmarkComplexityRequest {
  id: string;
  type: 'BENCHMARK_COMPLEXITY';
  code: string;
  funcName: string;
  sizes: number[];
}

export interface ComplexityPoint {
  n: number;
  steps: number;
  ms: number;
}

export interface BenchmarkComplexityResponse {
  id: string;
  type: 'BENCHMARK_RESULT';
  points: ComplexityPoint[];
  error?: string;
}

export interface InitSuccess {
  id: WorkerMessageId;
  type: 'INIT_SUCCESS';
  pyodideVersion: string;
  pythonVersion: string;
}

export interface InitError {
  id: WorkerMessageId;
  type: 'INIT_ERROR';
  error: string;
}

export interface RunResult {
  id: WorkerMessageId;
  type: 'RUN_RESULT';
  stdout: string;
  stderr: string;
  executionTimeMs: number;
}

export interface RunError {
  id: WorkerMessageId;
  type: 'RUN_ERROR';
  errorType: string;
  errorMessage: string;
  rawTraceback: string;
  lineNumber?: number;
}

export interface TestOutcome {
  name: string;
  passed: boolean;
  message?: string;
}

export interface TestResults {
  id: WorkerMessageId;
  type: 'TEST_RESULTS';
  visibleTests: TestOutcome[];
  hiddenTests?: TestOutcome[];
  allPassed: boolean;
  score: number; // 0.0 to 1.0
  stdout?: string;
  stderr?: string;
}

export interface AstResult {
  id: WorkerMessageId;
  type: 'AST_RESULT';
  valid: boolean;
  missingNodes?: string[];
  forbiddenNodesFound?: string[];
  error?: string;
}

export type WorkerResponse =
  | InitSuccess
  | InitError
  | RunResult
  | RunError
  | TestResults
  | AstResult
  | TraceResponse
  | BenchmarkComplexityResponse
  | SyncVfsResponse
  | RunAsgiResponse
  | RunSqlResponse;

export type PyodideStatus = 'idle' | 'loading' | 'ready' | 'running' | 'error' | 'restarting';
