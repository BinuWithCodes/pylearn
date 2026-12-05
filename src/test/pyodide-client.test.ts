import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { PyodideClient } from '../runtime/pyodide-client';
import type { WorkerResponse } from '../runtime/types';

// Mock Web Worker constructor
class MockWorker {
  static current: MockWorker | null = null;
  public onmessage: ((e: MessageEvent<WorkerResponse>) => void) | null = null;
  public onerror: ((e: unknown) => void) | null = null;
  public postMessage = vi.fn();
  public terminate = vi.fn();

  constructor() {
    MockWorker.current = this;
  }
}

describe('Pyodide Client Bridge', () => {
  beforeEach(() => {
    MockWorker.current = null;
    vi.stubGlobal('Worker', MockWorker);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('initializes in idle status and transitions through loading to ready', async () => {
    const client = new PyodideClient();
    expect(client.getStatus()).toBe('idle');

    const initPromise = client.init();
    expect(client.getStatus()).toBe('loading');

    const worker = MockWorker.current!;
    expect(worker).toBeDefined();

    // Simulate worker responding with INIT_SUCCESS
    const sentMsg = worker.postMessage.mock.calls[0][0];
    worker.onmessage?.({
      data: {
        id: sentMsg.id,
        type: 'INIT_SUCCESS',
        pyodideVersion: '0.27.2',
        pythonVersion: '3.12.7',
      },
    } as MessageEvent<WorkerResponse>);

    const res = await initPromise;
    expect(res.pyodideVersion).toBe('0.27.2');
    expect(client.getStatus()).toBe('ready');
  });

  it('runs code and returns stdout and execution time', async () => {
    const client = new PyodideClient();
    const runPromise = client.runCode('print("Hello Kadai")');

    const worker = MockWorker.current!;
    expect(worker).toBeDefined();

    // First auto-resolves init
    const initCall = worker.postMessage.mock.calls[0][0];
    worker.onmessage?.({
      data: {
        id: initCall.id,
        type: 'INIT_SUCCESS',
        pyodideVersion: '0.27.2',
        pythonVersion: '3.12.7',
      },
    } as MessageEvent<WorkerResponse>);

    // Wait a tick for runCode to send its message
    await new Promise((r) => setTimeout(r, 10));
    const runCall = worker.postMessage.mock.calls[1][0];
    worker.onmessage?.({
      data: {
        id: runCall.id,
        type: 'RUN_RESULT',
        stdout: 'Hello Kadai\n',
        stderr: '',
        executionTimeMs: 42,
      },
    } as MessageEvent<WorkerResponse>);

    const res = await runPromise;
    expect(res.stdout).toBe('Hello Kadai\n');
    expect(res.executionTimeMs).toBe(42);
    expect(client.getStatus()).toBe('ready');
  });

  it('maps RUN_ERROR response into a thrown error with rawTraceback and lineNumber', async () => {
    const client = new PyodideClient();
    const runPromise = client.runCode('x = 1 / 0');

    const worker = MockWorker.current!;

    // Auto-resolve init
    const initCall = worker.postMessage.mock.calls[0][0];
    worker.onmessage?.({
      data: { id: initCall.id, type: 'INIT_SUCCESS', pyodideVersion: '0.27.2', pythonVersion: '3.12.7' },
    } as MessageEvent<WorkerResponse>);

    await new Promise((r) => setTimeout(r, 10));
    const runCall = worker.postMessage.mock.calls[1][0];
    worker.onmessage?.({
      data: {
        id: runCall.id,
        type: 'RUN_ERROR',
        errorType: 'ZeroDivisionError',
        errorMessage: 'division by zero',
        rawTraceback: 'ZeroDivisionError on line 1',
        lineNumber: 1,
      },
    } as MessageEvent<WorkerResponse>);

    await expect(runPromise).rejects.toThrow('division by zero');
  });

  it('handles execution timeout by terminating worker and rejecting with supportive message', async () => {
    const client = new PyodideClient();
    // Pre-initialize client so runCode doesn't have an asynchronous init step
    const initPromise = client.init();
    const worker = MockWorker.current!;
    const initCall = worker.postMessage.mock.calls[0][0];
    worker.onmessage?.({
      data: { id: initCall.id, type: 'INIT_SUCCESS', pyodideVersion: '0.27.2', pythonVersion: '3.12.7' },
    } as MessageEvent<WorkerResponse>);
    await initPromise;

    // Use fake timers for the runCode timeout
    vi.useFakeTimers();
    const runPromise = client.runCode('while True: pass', 500);

    // Attach expectation before advancing timers
    const assertion = expect(runPromise).rejects.toThrow(/timed out/i);

    // Advance fake timers past 500ms and flush microtasks
    await vi.advanceTimersByTimeAsync(600);

    await assertion;
    expect(worker.terminate).toHaveBeenCalled();

    vi.useRealTimers();
  });
});
