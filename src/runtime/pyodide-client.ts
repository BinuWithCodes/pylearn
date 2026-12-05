import type {
  WorkerRequest,
  WorkerResponse,
  InitSuccess,
  RunResult,
  TestResults,
  AstResult,
  TraceResponse,
  TraceResult,
  PyodideStatus,
  ComplexityPoint,
  BenchmarkComplexityResponse,
  SyncVfsResponse,
  RunAsgiResponse,
  RunSqlResponse,
} from './types';

type ResponseHandler = (res: WorkerResponse) => void;

export class PyodideClient {
  private worker: Worker | null = null;
  private status: PyodideStatus = 'idle';
  private pendingRequests = new Map<string, { resolve: ResponseHandler; reject: (err: Error) => void; timer: ReturnType<typeof setTimeout> }>();
  private statusListeners = new Set<(status: PyodideStatus) => void>();
  private initPromise: Promise<InitSuccess> | null = null;

  constructor() {
    // Worker is instantiated lazily on first operation
  }

  public getStatus(): PyodideStatus {
    return this.status;
  }

  public subscribeStatus(listener: (status: PyodideStatus) => void): () => void {
    this.statusListeners.add(listener);
    listener(this.status);
    return () => {
      this.statusListeners.delete(listener);
    };
  }

  private setStatus(next: PyodideStatus) {
    if (this.status !== next) {
      this.status = next;
      this.statusListeners.forEach((fn) => fn(next));
    }
  }

  private ensureWorker(): Worker {
    if (this.worker) return this.worker;

    // Vite worker module instantiation
    const worker = new Worker(new URL('./pyodide.worker.ts', import.meta.url), {
      type: 'module',
    });

    worker.onmessage = (event: MessageEvent<WorkerResponse>) => {
      const resp = event.data;
      if (!resp || !resp.id) return;

      const pending = this.pendingRequests.get(resp.id);
      if (pending) {
        clearTimeout(pending.timer);
        this.pendingRequests.delete(resp.id);
        pending.resolve(resp);
      }
    };

    worker.onerror = (errEvent) => {
      console.error('Pyodide Worker Error:', errEvent);
      this.setStatus('error');
    };

    this.worker = worker;
    return worker;
  }

  private restartWorker() {
    this.setStatus('restarting');
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
    }
    // Reject all pending
    this.pendingRequests.forEach(({ reject, timer }) => {
      clearTimeout(timer);
      reject(new Error('Worker terminated due to timeout.'));
    });
    this.pendingRequests.clear();
    this.initPromise = null;

    // Re-create worker
    this.ensureWorker();
    this.setStatus('idle');
  }

  private sendRequest<T extends WorkerResponse>(req: WorkerRequest, timeoutMs: number = 10000): Promise<T> {
    const worker = this.ensureWorker();

    return new Promise<T>((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pendingRequests.delete(req.id);
        this.restartWorker();
        reject(
          new Error(
            `Not yet: Execution timed out after ${Math.round(timeoutMs / 1000)}s. Check for infinite loops in your code.`
          )
        );
      }, timeoutMs);

      this.pendingRequests.set(req.id, {
        resolve: (resp) => resolve(resp as T),
        reject,
        timer,
      });

      worker.postMessage(req);
    });
  }

  public async init(packages?: string[]): Promise<InitSuccess> {
    if (this.status === 'ready' && !packages) {
      return { id: 'cached', type: 'INIT_SUCCESS', pyodideVersion: '0.27.2', pythonVersion: '3.12.7' };
    }

    if (this.initPromise) {
      return this.initPromise;
    }

    this.setStatus('loading');
    const req: WorkerRequest = {
      id: `init-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      type: 'INIT',
      packages,
    };

    this.initPromise = this.sendRequest<WorkerResponse>(req, 30000)
      .then((res) => {
        if (res.type === 'INIT_SUCCESS') {
          this.setStatus('ready');
          return res as InitSuccess;
        } else {
          this.setStatus('error');
          throw new Error((res as { error?: string }).error || 'Pyodide init failed');
        }
      })
      .catch((err) => {
        this.setStatus('error');
        this.initPromise = null;
        throw err;
      });

    return this.initPromise;
  }

  public async runCode(code: string, timeoutMs?: number): Promise<RunResult> {
    await this.init();
    this.setStatus('running');
    const needsBackend = /\b(fastapi|pydantic|httpx|pytest|starlette)\b/.test(code);
    const effectiveTimeout = timeoutMs ?? (needsBackend ? 25000 : 10000);

    const req: WorkerRequest = {
      id: `run-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      type: 'RUN_CODE',
      code,
      timeoutMs: effectiveTimeout,
    };

    try {
      const resp = await this.sendRequest<WorkerResponse>(req, effectiveTimeout);
      this.setStatus('ready');

      if (resp.type === 'RUN_RESULT') {
        return resp as RunResult;
      } else if (resp.type === 'RUN_ERROR') {
        const runErr = resp as { errorType: string; errorMessage: string; rawTraceback: string; lineNumber?: number };
        const error = new Error(runErr.errorMessage) as Error & {
          errorType: string;
          rawTraceback: string;
          lineNumber?: number;
        };
        error.name = runErr.errorType;
        error.errorType = runErr.errorType;
        error.rawTraceback = runErr.rawTraceback;
        error.lineNumber = runErr.lineNumber;
        throw error;
      } else {
        const errDetail = (resp as { error?: string }).error;
        throw new Error(errDetail ? `Worker error (${resp.type}): ${errDetail}` : 'Unexpected worker response type: ' + resp.type);
      }
    } catch (e) {
      this.setStatus('ready');
      throw e;
    }
  }

  public async runTests(
    userCode: string,
    visibleTestCode: string,
    hiddenTestCode?: string,
    timeoutMs?: number
  ): Promise<TestResults> {
    await this.init();
    this.setStatus('running');
    const combined = `${userCode}\n${visibleTestCode}\n${hiddenTestCode ?? ''}`;
    const needsBackend = /\b(fastapi|pydantic|httpx|pytest|starlette)\b/.test(combined);
    const effectiveTimeout = timeoutMs ?? (needsBackend ? 25000 : 10000);

    const req: WorkerRequest = {
      id: `test-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      type: 'RUN_TESTS',
      userCode,
      visibleTestCode,
      hiddenTestCode,
    };

    try {
      const resp = await this.sendRequest<WorkerResponse>(req, effectiveTimeout);
      this.setStatus('ready');

      if (resp.type === 'TEST_RESULTS') {
        return resp as TestResults;
      } else if (resp.type === 'RUN_ERROR') {
        const runErr = resp as { errorType: string; errorMessage: string; rawTraceback: string };
        const error = new Error(runErr.errorMessage) as Error & {
          errorType: string;
          rawTraceback: string;
        };
        error.name = runErr.errorType;
        error.errorType = runErr.errorType;
        error.rawTraceback = runErr.rawTraceback;
        throw error;
      } else {
        const errDetail = (resp as { error?: string }).error;
        throw new Error(errDetail ? `Worker error (${resp.type}): ${errDetail}` : 'Unexpected worker response type: ' + resp.type);
      }
    } catch (e) {
      this.setStatus('ready');
      throw e;
    }
  }

  public async checkAst(
    code: string,
    requiredNodes?: string[],
    forbiddenNodes?: string[]
  ): Promise<AstResult> {
    await this.init();
    const req: WorkerRequest = {
      id: `ast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      type: 'CHECK_AST',
      code,
      requiredNodes,
      forbiddenNodes,
    };

    const resp = await this.sendRequest<WorkerResponse>(req, 5000);
    if (resp.type === 'AST_RESULT') {
      return resp as AstResult;
    }
    throw new Error('Unexpected AST response');
  }

  public async traceCode(
    code: string,
    maxSteps: number = 1000,
    timeoutMs: number = 3000
  ): Promise<TraceResult> {
    await this.init();
    this.setStatus('running');

    const req: WorkerRequest = {
      id: `trace-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      type: 'TRACE_CODE',
      code,
      maxSteps,
      timeoutMs,
    };

    try {
      const resp = await this.sendRequest<WorkerResponse>(req, timeoutMs);
      this.setStatus('ready');

      if (resp.type === 'TRACE_RESULT') {
        return (resp as TraceResponse).result;
      }
      throw new Error('Unexpected worker response type for trace: ' + resp.type);
    } catch (e: unknown) {
      this.setStatus('ready');
      const err = e as Error;
      if (err.message && err.message.includes('timed out')) {
        return {
          frames: [],
          totalSteps: 0,
          truncated: true,
          infiniteLoopDetected: true,
          executionTimeMs: timeoutMs,
          error: {
            type: 'TimeoutError',
            message: 'Execution timed out after 3s. Check for an infinite loop or recursion.',
          },
        };
      }
      throw e;
    }
  }

  public async benchmarkComplexity(
    code: string,
    funcName: string,
    sizes: number[] = [10, 50, 150, 300],
    timeoutMs: number = 3000
  ): Promise<{ points: ComplexityPoint[]; error?: string }> {
    await this.init();
    this.setStatus('running');

    const req: WorkerRequest = {
      id: `bench-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      type: 'BENCHMARK_COMPLEXITY',
      code,
      funcName,
      sizes,
    };

    try {
      const resp = await this.sendRequest<WorkerResponse>(req, timeoutMs);
      this.setStatus('ready');
      if (resp.type === 'BENCHMARK_RESULT') {
        const b = resp as BenchmarkComplexityResponse;
        return { points: b.points, error: b.error };
      }
      throw new Error('Unexpected worker response type for benchmark: ' + resp.type);
    } catch (e: unknown) {
      this.setStatus('ready');
      const err = e as Error;
      return {
        points: [],
        error: err.message || 'Benchmark failed',
      };
    }
  }

  public async syncVfs(
    files: Record<string, string>,
    timeoutMs: number = 10000
  ): Promise<{ fileCount: number }> {
    await this.init();
    const req: WorkerRequest = {
      id: `vfs-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      type: 'SYNC_VFS',
      files,
    };
    const resp = await this.sendRequest<WorkerResponse>(req, timeoutMs);
    if (resp.type === 'SYNC_VFS_RESULT') {
      return { fileCount: (resp as SyncVfsResponse).fileCount };
    }
    throw new Error('Unexpected response for SYNC_VFS: ' + resp.type);
  }

  public async runAsgiRequest(
    opts: {
      code?: string;
      entryModule?: string;
      method: string;
      path: string;
      headers?: Record<string, string>;
      bodyJson?: string;
    },
    timeoutMs: number = 25000
  ): Promise<RunAsgiResponse> {
    await this.init();
    this.setStatus('running');
    const req: WorkerRequest = {
      id: `asgi-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      type: 'RUN_ASGI_REQUEST',
      ...opts,
    };
    try {
      const resp = await this.sendRequest<WorkerResponse>(req, timeoutMs);
      this.setStatus('ready');
      if (resp.type === 'ASGI_RESULT') {
        return resp as RunAsgiResponse;
      }
      const errDetail = (resp as { error?: string }).error;
      throw new Error(
        errDetail ? `Worker error (${resp.type}): ${errDetail}` : 'Unexpected response for RUN_ASGI_REQUEST: ' + resp.type
      );
    } catch (e: unknown) {
      this.setStatus('ready');
      return {
        id: req.id,
        type: 'ASGI_RESULT',
        statusCode: 500,
        headers: {},
        bodyText: '',
        durationMs: 0,
        error: (e as Error).message,
      };
    }
  }

  public async runSql(
    sql: string,
    dbPath: string = ':memory:',
    timeoutMs: number = 5000
  ): Promise<RunSqlResponse> {
    await this.init();
    this.setStatus('running');
    const req: WorkerRequest = {
      id: `sql-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      type: 'RUN_SQL',
      sql,
      dbPath,
    };
    try {
      const resp = await this.sendRequest<WorkerResponse>(req, timeoutMs);
      this.setStatus('ready');
      if (resp.type === 'SQL_RESULT') {
        return resp as RunSqlResponse;
      }
      const errDetail = (resp as { error?: string }).error;
      throw new Error(
        errDetail ? `Worker error (${resp.type}): ${errDetail}` : 'Unexpected response for RUN_SQL: ' + resp.type
      );
    } catch (e: unknown) {
      this.setStatus('ready');
      return {
        id: req.id,
        type: 'SQL_RESULT',
        columns: [],
        rows: [],
        queryPlan: [],
        durationMs: 0,
        error: (e as Error).message,
      };
    }
  }
}

export const pyodideClient = new PyodideClient();
