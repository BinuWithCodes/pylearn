import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Loader2,
  Terminal as TerminalIcon,
  AlertTriangle,
  FileCode2,
  Globe,
  GitBranch,
  Plus,
} from 'lucide-react';
import { CodeEditor } from '../editor/CodeEditor';
import { EditorToolbar } from '../editor/EditorToolbar';
import { TerminalOutput } from './TerminalOutput';
import { TracebackDemystifier } from '../diagnostics/TracebackDemystifier';
import { AsgiTesterPanel } from './AsgiTesterPanel';
import { GitTerminalSim } from '../workmodes/GitTerminalSim';
import { pyodideClient } from '../../runtime/pyodide-client';
import { INITIAL_VIRTUAL_REPO } from '../../storage/adapter';
import type { PyodideStatus } from '../../runtime/types';

export interface DevIdeWindowProps {
  virtualRepo?: Record<string, string>;
  onUpdateRepo?: (files: Record<string, string>) => void;
  tourMode?: 'ide' | 'asgi' | 'git';
  onModeChange?: () => void;
}

export function DevIdeWindow({ virtualRepo, onUpdateRepo, tourMode, onModeChange }: DevIdeWindowProps) {
  const [localRepo, setLocalRepo] = useState<Record<string, string>>(
    () =>
      virtualRepo && Object.keys(virtualRepo).length > 0
        ? { ...INITIAL_VIRTUAL_REPO, ...virtualRepo }
        : { ...INITIAL_VIRTUAL_REPO }
  );

  const repoFiles = useMemo(
    () =>
      virtualRepo && Object.keys(virtualRepo).length > 0
        ? { ...INITIAL_VIRTUAL_REPO, ...virtualRepo }
        : localRepo,
    [virtualRepo, localRepo]
  );

  const fileNames = Object.keys(repoFiles);
  const [activeFile, setActiveFile] = useState<string>(
    fileNames.includes('kadai/cli.py') ? 'kadai/cli.py' : fileNames[0] || 'kadai/cli.py'
  );
  const [workspaceMode, setWorkspaceMode] = useState<'ide' | 'asgi' | 'git'>('ide');
  const effectiveWorkspaceMode = tourMode ?? workspaceMode;

  const selectWorkspaceMode = (mode: 'ide' | 'asgi' | 'git') => {
    setWorkspaceMode(mode);
    onModeChange?.();
  };
  const [stdout, setStdout] = useState('');
  const [stderr, setStderr] = useState('');
  const [executionTimeMs, setExecutionTimeMs] = useState<number | undefined>();
  const [activeTab, setActiveTab] = useState<'terminal' | 'diagnostics'>('terminal');
  const [runtimeError, setRuntimeError] = useState<{
    rawTraceback: string;
    errorType?: string;
    lineNumber?: number;
  } | null>(null);

  const [status, setStatus] = useState<PyodideStatus>(pyodideClient.getStatus());
  const isRunning = status === 'running';

  useEffect(() => {
    const unsub = pyodideClient.subscribeStatus(setStatus);
    return unsub;
  }, []);

  const code = repoFiles[activeFile] ?? '';

  const updateRepo = useCallback(
    (nextRepo: Record<string, string>) => {
      setLocalRepo(nextRepo);
      if (onUpdateRepo) onUpdateRepo(nextRepo);
    },
    [onUpdateRepo]
  );

  const handleCodeChange = useCallback(
    (nextCode: string) => {
      updateRepo({ ...repoFiles, [activeFile]: nextCode });
    },
    [repoFiles, activeFile, updateRepo]
  );

  const handleCreateFile = () => {
    const baseName = `kadai/module_${Object.keys(repoFiles).length + 1}.py`;
    updateRepo({
      ...repoFiles,
      [baseName]: '# New Kadai module\n',
    });
    setActiveFile(baseName);
  };

  const handleRunCode = useCallback(async () => {
    setRuntimeError(null);
    try {
      await pyodideClient.syncVfs(repoFiles);
      const res = await pyodideClient.runCode(code);
      setStdout(res.stdout);
      setStderr(res.stderr);
      setExecutionTimeMs(res.executionTimeMs);
      setActiveTab('terminal');
    } catch (err: unknown) {
      const e = err as Error & { rawTraceback?: string; errorType?: string; lineNumber?: number };
      const rawTb = e.rawTraceback || e.stack || String(e);
      setRuntimeError({
        rawTraceback: rawTb,
        errorType: e.errorType || e.name,
        lineNumber: e.lineNumber,
      });
      setActiveTab('diagnostics');
    }
  }, [code, repoFiles]);

  const handleReset = useCallback(() => {
    const defaultVal = INITIAL_VIRTUAL_REPO[activeFile] ?? '';
    updateRepo({ ...repoFiles, [activeFile]: defaultVal });
    setStdout('');
    setStderr('');
    setRuntimeError(null);
  }, [activeFile, repoFiles, updateRepo]);

  return (
    <div
      data-tour-target="tour-ide-workspace"
      className="flex flex-col h-full bg-surface-desktop select-none"
    >
      {/* Top Mode & File Toolbar */}
      <div
        data-tour-target="tour-ide-modes"
        className="bg-surface-panel-alt border-b border-surface-border px-3 py-1.5 flex flex-wrap items-center justify-between gap-2 shrink-0"
      >
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => selectWorkspaceMode('ide')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-code transition-colors ${
              effectiveWorkspaceMode === 'ide'
                ? 'bg-led-cyan/15 text-led-cyan font-bold border border-led-cyan/40'
                : 'text-text-muted hover:text-text-primary'
            }`}
          >
            <FileCode2 className="w-3.5 h-3.5" />
            <span>/workspace/kadai</span>
          </button>

          <button
            type="button"
            onClick={() => selectWorkspaceMode('asgi')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-code transition-colors ${
              effectiveWorkspaceMode === 'asgi'
                ? 'bg-led-emerald/15 text-led-emerald font-bold border border-led-emerald/40'
                : 'text-text-muted hover:text-text-primary'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>HTTP / ASGI Tester</span>
          </button>

          <button
            type="button"
            onClick={() => selectWorkspaceMode('git')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-code transition-colors ${
              effectiveWorkspaceMode === 'git'
                ? 'bg-led-amber/15 text-led-amber font-bold border border-led-amber/40'
                : 'text-text-muted hover:text-text-primary'
            }`}
          >
            <GitBranch className="w-3.5 h-3.5" />
            <span>Git &amp; Bash</span>
          </button>
        </div>

        <span className="text-[10px] font-code text-text-muted">
          MEMFS Repo ({fileNames.length} files synced)
        </span>
      </div>

      {effectiveWorkspaceMode === 'asgi' ? (
        <div className="flex-1 overflow-y-auto p-3 sm:p-4 pb-20 lg:pb-4">
          <AsgiTesterPanel
            virtualRepo={repoFiles}
            code={repoFiles['kadai/app.py']}
          />
        </div>
      ) : effectiveWorkspaceMode === 'git' ? (
        <div className="flex-1 overflow-y-auto p-3 sm:p-4 pb-20 lg:pb-4">
          <GitTerminalSim
            initialRepo={repoFiles}
            onRepoChange={updateRepo}
          />
        </div>
      ) : (
        <>
          <EditorToolbar
            onRun={handleRunCode}
            onReset={handleReset}
            isRunning={isRunning}
            status={status}
          />

          {/* File Selector Strip */}
          <div className="px-3 py-1.5 bg-surface-panel border-b border-surface-border flex items-center gap-1.5 overflow-x-auto shrink-0">
            {fileNames.map((fname) => (
              <button
                key={fname}
                type="button"
                onClick={() => setActiveFile(fname)}
                className={`px-2 py-0.5 rounded text-[11px] font-code whitespace-nowrap border transition-colors ${
                  activeFile === fname
                    ? 'bg-led-cyan/15 text-led-cyan border-led-cyan/40 font-bold'
                    : 'bg-surface-desktop text-text-muted border-surface-border hover:text-text-primary'
                }`}
              >
                {fname}
              </button>
            ))}
            <button
              type="button"
              onClick={handleCreateFile}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-code text-text-muted hover:text-led-emerald border border-dashed border-surface-border"
              title="Create new file in /workspace/kadai"
            >
              <Plus className="w-3 h-3" />
              <span>File</span>
            </button>
          </div>

          {/* Main Workspace Layout */}
          <div className="flex-1 min-h-0 p-3 sm:p-4 pb-20 lg:pb-4 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-4 overflow-y-auto lg:overflow-hidden">
            {/* Left Column: CodeMirror 6 Editor */}
            <div className="lg:col-span-7 flex flex-col min-h-[260px] h-[300px] sm:h-[340px] lg:h-full relative">
              {status === 'loading' && (
                <div className="absolute inset-0 z-10 bg-surface-desktop/90 backdrop-blur-sm flex flex-col items-center justify-center p-4 text-center rounded-xl border border-surface-border">
                  <Loader2 className="w-6 h-6 text-led-amber animate-spin mb-3" />
                  <h4 className="text-sm font-semibold text-text-primary">
                    Warming up your Python engine...
                  </h4>
                  <p className="text-xs text-text-muted mt-1 font-ui">
                    (Idhu un Python runtime Web Worker-a start pannuthu...)
                  </p>
                </div>
              )}

              <CodeEditor
                value={code}
                onChange={handleCodeChange}
                onRun={handleRunCode}
                minHeight="240px"
                className="flex-1 h-full"
              />
            </div>

            {/* Right Column: Output & Diagnostics */}
            <div className="lg:col-span-5 flex flex-col min-h-[220px] lg:min-h-0 lg:h-full bg-surface-panel border border-surface-border rounded-xl overflow-hidden">
              {/* Output Pane Tabs */}
              <div className="h-9 bg-surface-panel-alt border-b border-surface-border px-3 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setActiveTab('terminal')}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-code transition-colors ${
                      activeTab === 'terminal'
                        ? 'bg-surface-desktop text-led-cyan font-semibold border border-surface-border'
                        : 'text-text-muted hover:text-text-primary'
                    }`}
                  >
                    <TerminalIcon className="w-3.5 h-3.5" />
                    <span>Output</span>
                  </button>

                  {runtimeError && (
                    <button
                      type="button"
                      onClick={() => setActiveTab('diagnostics')}
                      className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-code transition-colors ${
                        activeTab === 'diagnostics'
                          ? 'bg-led-amber/15 text-led-amber font-semibold border border-led-amber/40'
                          : 'text-led-amber/80 hover:text-led-amber'
                      }`}
                    >
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span>Diagnostics</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Pane Content */}
              <div className="flex-1 p-3 overflow-y-auto min-h-0">
                {activeTab === 'terminal' ? (
                  <TerminalOutput
                    stdout={stdout}
                    stderr={stderr}
                    executionTimeMs={executionTimeMs}
                    onClear={() => {
                      setStdout('');
                      setStderr('');
                      setExecutionTimeMs(undefined);
                    }}
                  />
                ) : runtimeError ? (
                  <TracebackDemystifier
                    rawTraceback={runtimeError.rawTraceback}
                    errorType={runtimeError.errorType}
                    lineNumber={runtimeError.lineNumber}
                  />
                ) : null}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
