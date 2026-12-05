import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { PyodideClient } from '../runtime/pyodide-client';
import type { WorkerResponse, TraceResponse } from '../runtime/types';
import { PYTHON_TRACER_HARNESS } from '../runtime/tracer-harness';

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

describe('Tracer Harness & PySimLab Worker Protocol', () => {
  beforeEach(() => {
    MockWorker.current = null;
    vi.stubGlobal('Worker', MockWorker);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('contains the sys.settrace harness code with 1000-step cap check', () => {
    expect(PYTHON_TRACER_HARNESS).toContain('sys.settrace');
    expect(PYTHON_TRACER_HARNESS).toContain('_StepLimitExceeded');
    expect(PYTHON_TRACER_HARNESS).toContain('max_steps=1000');
    expect(PYTHON_TRACER_HARNESS).toContain('serialize_heap_object');
  });

  it('sends TRACE_CODE request to worker and receives parsed trace frames', async () => {
    const client = new PyodideClient();
    const tracePromise = client.traceCode('a = [1, 2]\nb = a\nb.append(3)');

    const worker = MockWorker.current!;
    expect(worker).toBeDefined();

    // Init handshake
    const initMsg = worker.postMessage.mock.calls[0][0];
    worker.onmessage?.({
      data: {
        id: initMsg.id,
        type: 'INIT_SUCCESS',
        pyodideVersion: '0.27.2',
        pythonVersion: '3.12.7',
      },
    } as MessageEvent<WorkerResponse>);

    // Wait a tick for traceCode to send its message after init resolves
    await new Promise((r) => setTimeout(r, 10));
    const traceMsg = worker.postMessage.mock.calls[1][0];
    expect(traceMsg.type).toBe('TRACE_CODE');
    expect(traceMsg.maxSteps).toBe(1000);

    const mockResponse: TraceResponse = {
      id: traceMsg.id,
      type: 'TRACE_RESULT',
      result: {
        frames: [
          {
            step: 0,
            line: 1,
            event: 'line',
            funcName: '<module>',
            callStack: [
              {
                id: 'frame-0-<module>',
                funcName: '<module>',
                line: 1,
                filename: '<string>',
                variables: {
                  a: {
                    name: 'a',
                    type: 'list',
                    repr: '[1, 2]',
                    isPointer: true,
                    targetHeapId: 4301,
                  },
                },
              },
            ],
            heap: {
              4301: {
                id: 4301,
                type: 'list',
                repr: '[1, 2]',
                elements: [
                  { value: '1' },
                  { value: '2' },
                ],
              },
            },
            stdout: '',
            deltaDescription: 'a = [1, 2]',
          },
          {
            step: 1,
            line: 2,
            event: 'line',
            funcName: '<module>',
            callStack: [
              {
                id: 'frame-0-<module>',
                funcName: '<module>',
                line: 2,
                filename: '<string>',
                variables: {
                  a: {
                    name: 'a',
                    type: 'list',
                    repr: '[1, 2]',
                    isPointer: true,
                    targetHeapId: 4301,
                  },
                  b: {
                    name: 'b',
                    type: 'list',
                    repr: '[1, 2]',
                    isPointer: true,
                    targetHeapId: 4301, // Points to same heap object!
                  },
                },
              },
            ],
            heap: {
              4301: {
                id: 4301,
                type: 'list',
                repr: '[1, 2]',
                elements: [
                  { value: '1' },
                  { value: '2' },
                ],
              },
            },
            stdout: '',
            deltaDescription: 'b updated to [1, 2]',
          },
        ],
        totalSteps: 2,
        truncated: false,
        infiniteLoopDetected: false,
        executionTimeMs: 12,
      },
    };

    worker.onmessage?.({
      data: mockResponse,
    } as MessageEvent<WorkerResponse>);

    const result = await tracePromise;
    expect(result.totalSteps).toBe(2);
    expect(result.frames[0].line).toBe(1);
    expect(result.frames[1].callStack[0].variables.b.targetHeapId).toBe(4301);
    expect(result.frames[1].callStack[0].variables.a.targetHeapId).toBe(
      result.frames[1].callStack[0].variables.b.targetHeapId
    );
  });

  it('gracefully handles timeout with infinite loop detection', async () => {
    vi.useFakeTimers();
    const client = new PyodideClient();
    const tracePromise = client.traceCode('while True: pass', 1000, 3000);

    const worker = MockWorker.current!;
    const initMsg = worker.postMessage.mock.calls[0][0];
    worker.onmessage?.({
      data: {
        id: initMsg.id,
        type: 'INIT_SUCCESS',
        pyodideVersion: '0.27.2',
        pythonVersion: '3.12.7',
      },
    } as MessageEvent<WorkerResponse>);

    await vi.advanceTimersByTimeAsync(3100);

    const res = await tracePromise;
    expect(res.infiniteLoopDetected).toBe(true);
    expect(res.truncated).toBe(true);
    expect(res.error?.type).toBe('TimeoutError');

    vi.useRealTimers();
  });
});
