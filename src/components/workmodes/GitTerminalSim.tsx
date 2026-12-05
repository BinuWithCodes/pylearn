import { useState, useRef, useEffect } from 'react';
import { Terminal, GitBranch, GitMerge, RotateCcw, AlertTriangle, CheckCircle2, CornerDownLeft } from 'lucide-react';
import { Button } from '../ui';
import { pyodideClient } from '../../runtime/pyodide-client';

interface CommitNode {
  id: string;
  message: string;
  branch: string;
  parentIds: string[];
  snapshot: Record<string, string>;
}

interface ConflictState {
  file: string;
  branchName: string;
  oursLabel: string;
  oursContent: string;
  theirsLabel: string;
  theirsContent: string;
}

export interface GitTerminalSimProps {
  initialRepo?: Record<string, string>;
  onRepoChange?: (files: Record<string, string>) => void;
  onConflictResolved?: () => void;
}

const DEFAULT_GIT_FILES: Record<string, string> = {
  'kadai/pricing.py': 'TAX_RATE = 0.05\n\ndef final_price(paise: int) -> int:\n    return round(paise * (1 + TAX_RATE))\n',
  'README.md': '# Kadai Backend\nRun: python kadai/pricing.py\n',
};

function shortHash(n: number): string {
  return (1048576 + n * 7919).toString(16).slice(0, 7);
}

export function GitTerminalSim({
  initialRepo,
  onRepoChange,
  onConflictResolved,
}: GitTerminalSimProps) {
  const seedFiles = initialRepo && Object.keys(initialRepo).length > 0 ? initialRepo : DEFAULT_GIT_FILES;

  const [files, setFiles] = useState<Record<string, string>>({ ...seedFiles });
  const [staged, setStaged] = useState<string[]>([]);
  const [currentBranch, setCurrentBranch] = useState<string>('main');
  const [branches, setBranches] = useState<Record<string, string>>({ main: 'c1' });
  const [commits, setCommits] = useState<CommitNode[]>([
    {
      id: 'c1',
      message: 'chore: init kadai repo',
      branch: 'main',
      parentIds: [],
      snapshot: { ...seedFiles },
    },
  ]);
  const [conflict, setConflict] = useState<ConflictState | null>(null);
  const [cwd, setCwd] = useState<string>('/workspace/kadai');
  const [commandInput, setCommandInput] = useState<string>('');
  const [history, setHistory] = useState<Array<{ kind: 'cmd' | 'out' | 'warn' | 'ok'; text: string }>>([
    {
      kind: 'ok',
      text: 'HearthOS Bash + Git Simulator ready. Type `help` for commands or try `git checkout -b fix/tax`.',
    },
  ]);
  const logEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (history.length > 1) {
      logEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [history]);

  const appendLog = (entries: Array<{ kind: 'cmd' | 'out' | 'warn' | 'ok'; text: string }>) => {
    setHistory((prev) => [...prev, ...entries]);
  };

  const commitFiles = (nextFiles: Record<string, string>) => {
    setFiles(nextFiles);
    if (onRepoChange) onRepoChange(nextFiles);
  };

  const handleSimulateConflict = () => {
    const mainHead = branches['main'] ?? commits[commits.length - 1].id;
    const baseSnapshot = { ...files };
    const featureCommitId = shortHash(commits.length + 1);
    const featureSnapshot = {
      ...baseSnapshot,
      'kadai/pricing.py':
        'TAX_RATE = 0.12  # GST tier update (feature/gst-update)\n\ndef final_price(paise: int) -> int:\n    return round(paise * (1 + TAX_RATE))\n',
    };

    const mainFixId = shortHash(commits.length + 2);
    const mainSnapshot = {
      ...baseSnapshot,
      'kadai/pricing.py':
        'TAX_RATE = 0.08  # Essentials cap (main)\n\ndef final_price(paise: int) -> int:\n    return round(paise * (1 + TAX_RATE))\n',
    };

    setCommits((prev) => [
      ...prev,
      {
        id: featureCommitId,
        message: 'feat: raise gst rate to 12%',
        branch: 'feature/gst-update',
        parentIds: [mainHead],
        snapshot: featureSnapshot,
      },
      {
        id: mainFixId,
        message: 'hotfix: cap essentials tax at 8%',
        branch: 'main',
        parentIds: [mainHead],
        snapshot: mainSnapshot,
      },
    ]);
    setBranches((prev) => ({
      ...prev,
      main: mainFixId,
      'feature/gst-update': featureCommitId,
    }));
    setCurrentBranch('main');
    commitFiles({
      ...mainSnapshot,
      'kadai/pricing.py': [
        '<<<<<<< HEAD (main)',
        'TAX_RATE = 0.08  # Essentials cap',
        '=======',
        'TAX_RATE = 0.12  # GST tier update',
        '>>>>>>> feature/gst-update',
        '',
        'def final_price(paise: int) -> int:',
        '    return round(paise * (1 + TAX_RATE))',
      ].join('\n'),
    });
    setConflict({
      file: 'kadai/pricing.py',
      branchName: 'feature/gst-update',
      oursLabel: 'HEAD (main)',
      oursContent: 'TAX_RATE = 0.08  # Essentials cap',
      theirsLabel: 'feature/gst-update',
      theirsContent: 'TAX_RATE = 0.12  # GST tier update',
    });
    appendLog([
      { kind: 'cmd', text: '$ git merge feature/gst-update' },
      {
        kind: 'warn',
        text: 'CONFLICT (content): Merge conflict in kadai/pricing.py! Resolve markers below, then run `git add kadai/pricing.py` and `git commit -m "resolve merge conflict"`.',
      },
    ]);
  };

  const resolveConflictChoice = (choice: 'ours' | 'theirs' | 'both') => {
    if (!conflict) return;
    const chosenBody =
      choice === 'ours'
        ? conflict.oursContent
        : choice === 'theirs'
        ? conflict.theirsContent
        : `${conflict.oursContent}\n# Merged note: ${conflict.theirsContent}`;

    const resolvedText = `${chosenBody}\n\ndef final_price(paise: int) -> int:\n    return round(paise * (1 + TAX_RATE))\n`;
    const nextFiles = { ...files, [conflict.file]: resolvedText };
    commitFiles(nextFiles);
    setStaged((prev) => (prev.includes(conflict.file) ? prev : [...prev, conflict.file]));
    setConflict(null);
    appendLog([
      {
        kind: 'ok',
        text: `Resolved conflict in ${conflict.file} (${choice}) and staged file. Finish with \`git commit -m "merge feature/gst-update"\`.`,
      },
    ]);
  };

  const runCommand = async (rawCmd: string) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;
    appendLog([{ kind: 'cmd', text: `${cwd} $ ${trimmed}` }]);

    const parts = trimmed.match(/(?:[^\s"']+|"[^"]*"|'[^']*')+/g) ?? [];
    const cmd = parts[0];
    const args = parts.slice(1).map((a) => a.replace(/^["']|["']$/g, ''));

    if (cmd === 'clear') {
      setHistory([]);
      return;
    }

    if (cmd === 'help') {
      appendLog([
        {
          kind: 'out',
          text: [
            'Linux:   pwd | ls | cd <dir> | cat <file> | touch <file> | echo "txt" > <file> | clear',
            'Python:  python --version | python <file>',
            'Git:     git status | git log | git branch | git checkout [-b] <branch> | git add <file|.> | git commit -m "<msg>" | git merge <branch>',
          ].join('\n'),
        },
      ]);
      return;
    }

    if (cmd === 'pwd') {
      appendLog([{ kind: 'out', text: cwd }]);
      return;
    }

    if (cmd === 'cd') {
      const target = args[0] || '/workspace/kadai';
      if (target === '..') {
        setCwd('/workspace');
      } else if (target.startsWith('/')) {
        setCwd(target);
      } else {
        setCwd(target === 'kadai' ? '/workspace/kadai' : `${cwd}/${target}`.replace('//', '/'));
      }
      return;
    }

    if (cmd === 'ls') {
      const names = Object.keys(files).sort().join('   ');
      appendLog([{ kind: 'out', text: names || '(empty workspace)' }]);
      return;
    }

    if (cmd === 'cat') {
      const target = args[0];
      if (!target || !(target in files)) {
        appendLog([{ kind: 'warn', text: `cat: ${target ?? '(missing)'}: No such file in workspace` }]);
      } else {
        appendLog([{ kind: 'out', text: files[target] }]);
      }
      return;
    }

    if (cmd === 'touch') {
      const target = args[0];
      if (!target) {
        appendLog([{ kind: 'warn', text: 'usage: touch <filename>' }]);
      } else {
        commitFiles({ ...files, [target]: files[target] ?? '' });
        appendLog([{ kind: 'ok', text: `Created ${target}` }]);
      }
      return;
    }

    if (cmd === 'echo' && trimmed.includes('>')) {
      const [left, right] = trimmed.split('>');
      const text = left.replace(/^echo\s+/, '').trim().replace(/^["']|["']$/g, '');
      const targetFile = right.trim();
      if (targetFile) {
        commitFiles({ ...files, [targetFile]: `${text}\n` });
        appendLog([{ kind: 'ok', text: `Wrote to ${targetFile}` }]);
        return;
      }
    }

    if (cmd === 'python') {
      if (args[0] === '--version') {
        appendLog([{ kind: 'out', text: 'Python 3.12.7 (Pyodide 0.27.2 WASM Worker)' }]);
        return;
      }
      const target = args[0];
      if (!target || !(target in files)) {
        appendLog([{ kind: 'warn', text: `python: can't open file '${target ?? ''}': No such file` }]);
        return;
      }
      try {
        await pyodideClient.syncVfs(files);
        const res = await pyodideClient.runCode(files[target], 5000);
        if (res.stdout) appendLog([{ kind: 'out', text: res.stdout.trimEnd() }]);
        if (res.stderr) appendLog([{ kind: 'warn', text: res.stderr.trimEnd() }]);
        if (!res.stdout && !res.stderr) appendLog([{ kind: 'ok', text: '(exited 0 with no output)' }]);
      } catch (e: unknown) {
        appendLog([{ kind: 'warn', text: (e as Error).message }]);
      }
      return;
    }

    if (cmd === 'git') {
      const sub = args[0];
      const headCommitId = branches[currentBranch];
      const headCommit = commits.find((c) => c.id === headCommitId);
      const modifiedFiles = Object.keys(files).filter(
        (k) => !headCommit || headCommit.snapshot[k] !== files[k]
      );

      if (sub === 'status') {
        appendLog([
          {
            kind: 'out',
            text: [
              `On branch ${currentBranch} (HEAD -> ${headCommitId})`,
              conflict ? `Unmerged paths: ${conflict.file} (fix conflict markers)` : '',
              staged.length > 0 ? `Changes to be committed: ${staged.join(', ')}` : '',
              modifiedFiles.length > 0
                ? `Modified/untracked: ${modifiedFiles.filter((f) => !staged.includes(f)).join(', ') || 'none'}`
                : 'nothing to commit, working tree clean',
            ]
              .filter(Boolean)
              .join('\n'),
          },
        ]);
        return;
      }

      if (sub === 'log') {
        const lines = [...commits]
          .reverse()
          .slice(0, 8)
          .map((c) => `* ${c.id} (${c.branch}) ${c.message}`);
        appendLog([{ kind: 'out', text: lines.join('\n') }]);
        return;
      }

      if (sub === 'branch') {
        const out = Object.keys(branches)
          .map((b) => (b === currentBranch ? `* ${b}` : `  ${b}`))
          .join('\n');
        appendLog([{ kind: 'out', text: out }]);
        return;
      }

      if (sub === 'checkout') {
        if (conflict) {
          appendLog([{ kind: 'warn', text: 'error: resolve your current merge conflict before switching branches.' }]);
          return;
        }
        if (args[1] === '-b' && args[2]) {
          const newBr = args[2];
          if (branches[newBr]) {
            appendLog([{ kind: 'warn', text: `fatal: a branch named '${newBr}' already exists` }]);
            return;
          }
          setBranches((prev) => ({ ...prev, [newBr]: headCommitId }));
          setCurrentBranch(newBr);
          appendLog([{ kind: 'ok', text: `Switched to a new branch '${newBr}'` }]);
          return;
        }
        const targetBr = args[1];
        if (!targetBr || !branches[targetBr]) {
          appendLog([{ kind: 'warn', text: `error: pathspec '${targetBr ?? ''}' did not match any branch` }]);
          return;
        }
        const targetSnap = commits.find((c) => c.id === branches[targetBr])?.snapshot;
        setCurrentBranch(targetBr);
        if (targetSnap) commitFiles({ ...targetSnap });
        setStaged([]);
        appendLog([{ kind: 'ok', text: `Switched to branch '${targetBr}'` }]);
        return;
      }

      if (sub === 'add') {
        const target = args[1];
        if (!target) {
          appendLog([{ kind: 'warn', text: 'Nothing specified, nothing added. Try `git add .`' }]);
          return;
        }
        if (target === '.') {
          setStaged(Object.keys(files));
          appendLog([{ kind: 'ok', text: 'Staged all workspace files.' }]);
        } else if (target in files) {
          setStaged((prev) => (prev.includes(target) ? prev : [...prev, target]));
          appendLog([{ kind: 'ok', text: `Staged ${target}` }]);
        } else {
          appendLog([{ kind: 'warn', text: `fatal: pathspec '${target}' did not match any files` }]);
        }
        return;
      }

      if (sub === 'commit') {
        if (conflict) {
          appendLog([{ kind: 'warn', text: `error: resolve conflict in ${conflict.file} first.` }]);
          return;
        }
        const mIdx = args.indexOf('-m');
        const msg = mIdx >= 0 ? args[mIdx + 1] : '';
        if (!msg) {
          appendLog([{ kind: 'warn', text: 'error: provide a message via `git commit -m "your message"`' }]);
          return;
        }
        if (staged.length === 0 && modifiedFiles.length === 0) {
          appendLog([{ kind: 'warn', text: 'nothing staged to commit (run `git add .` first).' }]);
          return;
        }
        const newId = shortHash(commits.length + 1);
        const parentIds = [headCommitId];
        if (msg.toLowerCase().includes('merge') && branches['feature/gst-update']) {
          parentIds.push(branches['feature/gst-update']);
        }
        const newCommit: CommitNode = {
          id: newId,
          message: msg,
          branch: currentBranch,
          parentIds,
          snapshot: { ...files },
        };
        setCommits((prev) => [...prev, newCommit]);
        setBranches((prev) => ({ ...prev, [currentBranch]: newId }));
        setStaged([]);
        appendLog([{ kind: 'ok', text: `[${currentBranch} ${newId}] ${msg}` }]);
        if (parentIds.length > 1 && onConflictResolved) {
          onConflictResolved();
        }
        return;
      }

      if (sub === 'merge') {
        const source = args[1];
        if (!source || !branches[source]) {
          appendLog([{ kind: 'warn', text: `merge: ${source ?? '(none)'} - not something we can merge` }]);
          return;
        }
        if (source === currentBranch) {
          appendLog([{ kind: 'out', text: 'Already up to date.' }]);
          return;
        }
        const srcCommit = commits.find((c) => c.id === branches[source]);
        if (!srcCommit) return;
        const mergeId = shortHash(commits.length + 1);
        const mergedSnap = { ...files, ...srcCommit.snapshot };
        const mergeCommit: CommitNode = {
          id: mergeId,
          message: `Merge branch '${source}' into ${currentBranch}`,
          branch: currentBranch,
          parentIds: [headCommitId, srcCommit.id],
          snapshot: mergedSnap,
        };
        commitFiles(mergedSnap);
        setCommits((prev) => [...prev, mergeCommit]);
        setBranches((prev) => ({ ...prev, [currentBranch]: mergeId }));
        appendLog([{ kind: 'ok', text: `Merged '${source}' cleanly into ${currentBranch} (${mergeId}).` }]);
        return;
      }

      appendLog([{ kind: 'warn', text: `git: '${sub ?? ''}' is not a supported command here. Type \`help\`.` }]);
      return;
    }

    appendLog([{ kind: 'warn', text: `bash: ${cmd}: command not found (type \`help\`)` }]);
  };

  return (
    <div className="p-3.5 bg-surface-panel rounded-xl border border-surface-border space-y-3">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-surface-border">
        <div className="flex items-center gap-2 text-xs font-code font-bold text-led-cyan uppercase">
          <Terminal className="w-4 h-4" />
          <span>P0 Terminal, Python CLI &amp; Git DAG Sandbox</span>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={handleSimulateConflict}
            className="text-[11px] font-code gap-1 text-led-amber"
          >
            <GitMerge className="w-3.5 h-3.5" />
            <span>Simulate Merge Conflict</span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              commitFiles({ ...seedFiles });
              setConflict(null);
              setStaged([]);
              setCurrentBranch('main');
              setBranches({ main: 'c1' });
              setCommits([commits[0]]);
            }}
            className="text-[11px] font-code"
            title="Reset Git Repo"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>

      {/* Live SVG Commit DAG */}
      <div className="p-3 rounded-xl bg-surface-desktop border border-surface-border space-y-1.5 overflow-x-auto">
        <div className="flex items-center justify-between text-[10px] font-code text-text-muted uppercase">
          <span className="inline-flex items-center gap-1">
            <GitBranch className="w-3 h-3 text-led-emerald" />
            <span>Live Git Commit Graph (HEAD → {currentBranch})</span>
          </span>
          <span>{commits.length} commits</span>
        </div>

        <svg
          viewBox={`0 0 ${Math.max(420, commits.length * 105 + 40)} 84`}
          className="w-full min-w-[380px] h-20"
        >
          {commits.map((c, idx) => {
            const x = 45 + idx * 100;
            const y = c.branch === 'main' ? 30 : 62;
            const isHead = branches[currentBranch] === c.id;
            return (
              <g key={c.id}>
                {c.parentIds.map((pid) => {
                  const pIdx = commits.findIndex((p) => p.id === pid);
                  if (pIdx < 0) return null;
                  const px = 45 + pIdx * 100;
                  const py = commits[pIdx].branch === 'main' ? 30 : 62;
                  return (
                    <line
                      key={`${pid}-${c.id}`}
                      x1={px}
                      y1={py}
                      x2={x}
                      y2={y}
                      stroke="#38BDF8"
                      strokeWidth="2"
                      opacity="0.6"
                    />
                  );
                })}
                <circle
                  cx={x}
                  cy={y}
                  r={isHead ? 10 : 8}
                  fill={isHead ? '#34D399' : '#0F172A'}
                  stroke={c.branch === 'main' ? '#38BDF8' : '#F59E0B'}
                  strokeWidth="2.5"
                />
                <text
                  x={x}
                  y={y - 14}
                  textAnchor="middle"
                  fill="#94A3B8"
                  fontSize="9"
                  fontFamily="monospace"
                >
                  {c.id}
                </text>
                <text
                  x={x}
                  y={y + 20}
                  textAnchor="middle"
                  fill={isHead ? '#34D399' : '#CBD5E1'}
                  fontSize="8.5"
                  fontFamily="monospace"
                >
                  {isHead ? `HEAD:${c.branch}` : c.branch.slice(0, 12)}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Interactive Merge Conflict Resolver */}
      {conflict && (
        <div className="p-3 rounded-xl bg-led-amber/10 border border-led-amber/40 space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-code font-bold text-led-amber">
              <AlertTriangle className="w-4 h-4" />
              <span>Merge Conflict in {conflict.file}</span>
            </div>
            <span className="text-[10px] font-code text-text-muted">Choose resolution strategy</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-code text-xs">
            <div className="p-2 rounded bg-surface-desktop border border-led-cyan/40 space-y-1">
              <div className="text-[10px] text-led-cyan font-bold">{conflict.oursLabel} (Current)</div>
              <pre className="text-text-primary whitespace-pre-wrap">{conflict.oursContent}</pre>
            </div>
            <div className="p-2 rounded bg-surface-desktop border border-led-amber/40 space-y-1">
              <div className="text-[10px] text-led-amber font-bold">{conflict.theirsLabel} (Incoming)</div>
              <pre className="text-text-primary whitespace-pre-wrap">{conflict.theirsContent}</pre>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button size="sm" variant="secondary" onClick={() => resolveConflictChoice('ours')} className="text-xs font-code gap-1">
              <CheckCircle2 className="w-3 h-3 text-led-cyan" />
              <span>Keep Current ({conflict.oursLabel})</span>
            </Button>
            <Button size="sm" variant="secondary" onClick={() => resolveConflictChoice('theirs')} className="text-xs font-code gap-1">
              <CheckCircle2 className="w-3 h-3 text-led-amber" />
              <span>Accept Incoming ({conflict.theirsLabel})</span>
            </Button>
            <Button size="sm" variant="secondary" onClick={() => resolveConflictChoice('both')} className="text-xs font-code">
              <span>Combine Both</span>
            </Button>
          </div>
        </div>
      )}

      {/* Interactive Bash Output & Prompt */}
      <div className="rounded-xl bg-surface-desktop border border-surface-border overflow-hidden">
        <div className="p-3 h-48 overflow-y-auto font-code text-xs space-y-1.5 select-text">
          {history.map((entry, idx) => (
            <pre
              key={idx}
              className={`whitespace-pre-wrap leading-relaxed ${
                entry.kind === 'cmd'
                  ? 'text-led-cyan font-semibold'
                  : entry.kind === 'warn'
                  ? 'text-led-amber'
                  : entry.kind === 'ok'
                  ? 'text-led-emerald'
                  : 'text-text-secondary'
              }`}
            >
              {entry.text}
            </pre>
          ))}
          <div ref={logEndRef} />
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            const c = commandInput;
            setCommandInput('');
            void runCommand(c);
          }}
          className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-2 bg-surface-panel border-t border-surface-border min-w-0"
        >
          <span className="text-[11px] sm:text-xs font-code text-led-emerald shrink-0">
            <span className="sm:hidden">~/kadai $</span>
            <span className="hidden sm:inline">{cwd} $</span>
          </span>
          <input
            type="text"
            aria-label="Shell command"
            value={commandInput}
            onChange={(e) => setCommandInput(e.target.value)}
            placeholder="ls, git status, python kadai/cli.py"
            className="flex-1 min-w-0 bg-transparent font-code text-xs text-text-primary focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1 px-2 py-1 rounded bg-led-cyan/15 text-led-cyan text-[10px] font-code font-bold hover:bg-led-cyan/25 shrink-0"
          >
            <span>Run</span>
            <CornerDownLeft className="w-3 h-3" />
          </button>
        </form>
      </div>
    </div>
  );
}
