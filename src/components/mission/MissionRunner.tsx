import { useState, useReducer, useCallback, useEffect, useRef } from 'react';
import {
  ArrowLeft,
  Terminal,
  Sparkles,
  Play,
  Lightbulb,
  Loader2,
  Code2,
} from 'lucide-react';
import { useLanguage } from '../../i18n';
import { StepHeader } from './StepHeader';
import { Step1PlayHook } from './steps/Step1PlayHook';
import { Step2Predict } from './steps/Step2Predict';
import { Step3Theater } from './steps/Step3Theater';
import { Step4Blueprint } from './steps/Step4Blueprint';
import { Step5Scaffold } from './steps/Step5Scaffold';
import { Step6Explain } from './steps/Step6Explain';
import { Step7Mastery } from './steps/Step7Mastery';
import { Step8Recall } from './steps/Step8Recall';
import { SageChatWindow } from '../mentor/SageChatWindow';
import { CodeEditor } from '../editor/CodeEditor';
import { TracebackDemystifier } from '../diagnostics/TracebackDemystifier';
import { pyodideClient } from '../../runtime/pyodide-client';
import { createInitialMissionState, missionReducer } from '../../engine/mission-engine';
import { calculateMasteryScore } from '../../engine/scoring';
import { recordMissionCompletion } from '../../engine/gamification/profile-progression';
import { loadConceptNode, type LoadedMissionTarget } from '../../content/nodes/async-loader';
import { RoadmapPreviewView } from './RoadmapPreviewView';
import type { ConceptNode } from '../../content/types';
import type { LearnerProfile } from '../../storage/adapter';
import type { SageContext } from '../../services/sage';

interface MissionRunnerProps {
  nodeId: string;
  profile?: LearnerProfile;
  onUpdateProfile: (updater: (prev: LearnerProfile) => LearnerProfile) => void;
  onClose: () => void;
  onLaunchMission?: (nodeId: string) => void;
  tourRightTab?: WorkbenchTab;
  tourShowWorkbenchMobile?: boolean;
  onWorkbenchInteraction?: () => void;
}

type WorkbenchTab = 'scratchpad' | 'sage' | 'hints';

export function MissionRunner({
  nodeId,
  profile,
  onUpdateProfile,
  onClose,
  onLaunchMission,
  tourRightTab,
  tourShowWorkbenchMobile,
  onWorkbenchInteraction,
}: MissionRunnerProps) {
  const [loaded, setLoaded] = useState<LoadedMissionTarget | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    loadConceptNode(nodeId)
      .then((res) => {
        if (!active) return;
        setLoaded(res);
        setIsLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setLoaded(null);
        setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [nodeId]);

  if (isLoading) {
    return (
      <div className="h-full flex items-center justify-center p-6">
        <div className="flex items-center gap-2 text-xs font-code text-text-muted">
          <Loader2 className="w-4 h-4 animate-spin text-brand-copper" />
          <span>Loading mission module...</span>
        </div>
      </div>
    );
  }

  if (!loaded) {
    return (
      <div className="h-full flex items-center justify-center p-6">
        <div className="p-8 text-center text-text-secondary font-ui space-y-3 bg-surface-panel border border-surface-border rounded-lg max-w-md">
          <p className="text-sm font-semibold text-text-primary">Mission Not Found</p>
          <p className="text-xs text-text-muted">
            Could not resolve curriculum node &quot;{nodeId}&quot;.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1.5 rounded-md bg-brand-copper text-white text-xs font-code font-semibold"
          >
            Return to Cockpit
          </button>
        </div>
      </div>
    );
  }

  if (loaded.kind === 'preview') {
    return (
      <RoadmapPreviewView
        nodeDef={loaded.nodeDef}
        phaseConfig={loaded.phaseConfig}
        previewNode={loaded.previewNode}
        onClose={onClose}
        onJumpToActive={
          onLaunchMission ? () => onLaunchMission('p0-terminal-basics') : undefined
        }
      />
    );
  }

  return (
    <AuthoredMissionStudio
      key={loaded.node.id}
      node={loaded.node}
      profile={profile}
      onUpdateProfile={onUpdateProfile}
      onClose={onClose}
      tourRightTab={tourRightTab}
      tourShowWorkbenchMobile={tourShowWorkbenchMobile}
      onWorkbenchInteraction={onWorkbenchInteraction}
    />
  );
}

interface AuthoredMissionStudioProps {
  node: ConceptNode;
  profile?: LearnerProfile;
  onUpdateProfile: (updater: (prev: LearnerProfile) => LearnerProfile) => void;
  onClose: () => void;
  tourRightTab?: WorkbenchTab;
  tourShowWorkbenchMobile?: boolean;
  onWorkbenchInteraction?: () => void;
}

function AuthoredMissionStudio({
  node,
  profile,
  onUpdateProfile,
  onClose,
  tourRightTab,
  tourShowWorkbenchMobile,
  onWorkbenchInteraction,
}: AuthoredMissionStudioProps) {
  const { t } = useLanguage();
  const nodeId = node.id;

  const [rightTab, setRightTab] = useState<WorkbenchTab>('scratchpad');
  const [mobileShowWorkbench, setMobileShowWorkbench] = useState(false);
  const effectiveRightTab = tourRightTab ?? rightTab;
  const effectiveMobileShowWorkbench =
    typeof tourShowWorkbenchMobile === 'boolean' ? tourShowWorkbenchMobile : mobileShowWorkbench;

  const [capturedCode, setCapturedCode] = useState<string>('');
  const [capturedError, setCapturedError] = useState<string | undefined>(undefined);
  const [liveAttempts, setLiveAttempts] = useState<number>(0);

  // Persistent Right-Pane Scratchpad State
  const [scratchCode, setScratchCode] = useState<string>(
    () => node.concept.tinkerSnippet || node.workedExample.code || node.freeCode.starter || ''
  );
  const [scratchOutput, setScratchOutput] = useState<string | null>(null);
  const [scratchError, setScratchError] = useState<string | null>(null);
  const [isRunningScratch, setIsRunningScratch] = useState(false);
  const [revealedHints, setRevealedHints] = useState<number>(1);

  const leftPaneRef = useRef<HTMLDivElement>(null);
  const [state, dispatch] = useReducer(missionReducer, nodeId, createInitialMissionState);

  useEffect(() => {
    if (leftPaneRef.current) {
      leftPaneRef.current.scrollTop = 0;
    }
  }, [nodeId, state.currentStepIndex]);

  const nodeTitleStr =
    typeof node.title === 'string' ? node.title : node.title.en || 'Lesson';
  const conceptSummaryStr =
    typeof node.concept.plain === 'string' ? node.concept.plain : node.concept.plain.en || '';

  const sageContext: SageContext = {
    nodeId,
    nodeTitle: nodeTitleStr,
    conceptSummary: conceptSummaryStr,
    learnerCode:
      capturedCode ||
      scratchCode ||
      node.freeCode.starter ||
      node.workedExample.code,
    tracebackError: capturedError || scratchError || undefined,
    attemptsCount: Math.max(liveAttempts, state.predictAttempted ? 1 : 0, state.masteryAttempted ? 1 : 0),
    language: profile?.language || 'en',
    offlineHints: node.freeCode.hints.map((h, i) => `Tier ${i + 1}: ${t(h)}`),
  };

  const handleRunScratchpad = useCallback(async () => {
    setIsRunningScratch(true);
    setScratchError(null);
    setScratchOutput(null);
    try {
      const res = await pyodideClient.runCode(scratchCode);
      setScratchOutput(res.stdout || '(No stdout printed — add print(...) to inspect values)');
      if (res.stderr) setScratchError(res.stderr);
    } catch (err: unknown) {
      const e = err as Error & { rawTraceback?: string };
      setScratchError(e.rawTraceback || e.message);
    } finally {
      setIsRunningScratch(false);
    }
  }, [scratchCode]);

  const handleHijackToScratchpad = useCallback((codeToLoad: string) => {
    setScratchCode(codeToLoad);
    setRightTab('scratchpad');
    setMobileShowWorkbench(true);
  }, []);

  const handleFinishMission = useCallback(() => {
    const report = calculateMasteryScore({
      attempts: state.totalAttempts,
      hintsUsed: state.hintsUsedCount,
      isFirstAttemptSuccess: state.totalAttempts === 1,
      passMark: node.masteryCheck.passMark ?? 0.85,
    });

    onUpdateProfile((prev) =>
      recordMissionCompletion(prev, {
        node,
        score: report.score,
        baseXP: report.earnedXP,
        learnerCode: capturedCode,
      })
    );

    onClose();
  }, [node, state.totalAttempts, state.hintsUsedCount, capturedCode, onUpdateProfile, onClose]);

  return (
    <div className="h-full flex flex-col bg-surface-desktop overflow-hidden">
      {/* Studio Top Bar */}
      <div className="h-12 bg-surface-panel border-b border-surface-border px-3 sm:px-5 flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface-panel-alt hover:bg-surface-panel-hover border border-surface-border text-xs font-code text-text-secondary hover:text-text-primary transition-colors shrink-0"
            aria-label="Back to Cockpit"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Cockpit</span>
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-code text-[11px] px-1.5 py-0.5 rounded bg-brand-copper/15 text-brand-copper border border-brand-copper/30 font-semibold shrink-0">
                {node.phase}
              </span>
              <h1 className="text-sm font-bold text-text-primary truncate">{t(node.title)}</h1>
            </div>
            <p className="text-[11px] text-text-muted truncate hidden sm:block">{node.kadaiTieIn}</p>
          </div>
        </div>

        {/* Mobile Workbench Toggle + Sage Quick Switch */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileShowWorkbench((v) => !v);
              onWorkbenchInteraction?.();
            }}
            className="lg:hidden inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface-panel-alt border border-surface-border text-xs font-code text-text-primary"
          >
            <Code2 className="w-3.5 h-3.5 text-brand-copper" />
            <span>{effectiveMobileShowWorkbench ? 'Lesson' : 'Workbench'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setRightTab('sage');
              setMobileShowWorkbench(true);
            }}
            className={`hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-code border transition-colors ${
              effectiveRightTab === 'sage'
                ? 'border-brand-copper bg-brand-copper/15 text-brand-copper font-semibold'
                : 'border-surface-border bg-surface-panel-alt text-text-secondary hover:text-text-primary'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Sage Mentor</span>
          </button>
        </div>
      </div>

      {/* 4-Act Stepper */}
      <div data-tour-target="tour-mission-stepper" className="shrink-0">
        <StepHeader
          currentStepIndex={state.currentStepIndex}
          completedSteps={state.completedSteps}
          onSelectStep={(idx) => dispatch({ type: 'GO_TO_STEP', stepIndex: idx })}
        />
      </div>

      {/* Split-Pane Studio Body */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
        {/* LEFT PANE (7 cols): Guided 4-Act Mission Flow */}
        <div
          ref={leftPaneRef}
          className={`lg:col-span-7 overflow-y-auto p-4 sm:p-6 pb-20 lg:pb-6 bg-surface-desktop/70 ${
            effectiveMobileShowWorkbench ? 'hidden lg:block' : 'block'
          }`}
        >
          {state.currentStepIndex === 0 && (
            <Step1PlayHook node={node} onContinue={() => dispatch({ type: 'NEXT_STEP' })} />
          )}

          {state.currentStepIndex === 1 && (
            <Step2Predict
              node={node}
              savedChoice={state.predictChoice}
              onRecordPredict={(choice, isCorrect) =>
                dispatch({ type: 'RECORD_PREDICT', choice, isCorrect })
              }
              onContinue={() => dispatch({ type: 'NEXT_STEP' })}
            />
          )}

          {state.currentStepIndex === 2 && (
            <Step3Theater
              node={node}
              onTinker={() => handleHijackToScratchpad(node.workedExample.code)}
              onContinue={() => dispatch({ type: 'NEXT_STEP' })}
            />
          )}

          {state.currentStepIndex === 3 && (
            <Step4Blueprint
              node={node}
              onSuccess={(order, indents) =>
                dispatch({ type: 'UPDATE_PARSONS', order, indents, isCorrect: true })
              }
              onContinue={() => dispatch({ type: 'NEXT_STEP' })}
            />
          )}

          {state.currentStepIndex === 4 && (
            <Step5Scaffold
              node={node}
              onSuccess={(answers) =>
                dispatch({ type: 'UPDATE_GAP', answers, isCorrect: true })
              }
              onCodeChange={setCapturedCode}
              onErrorChange={setCapturedError}
              onAttempt={() => setLiveAttempts((a) => a + 1)}
              onContinue={() => dispatch({ type: 'NEXT_STEP' })}
            />
          )}

          {state.currentStepIndex === 5 && (
            <Step6Explain
              node={node}
              onSuccess={(text, confidence, selfChecked) =>
                dispatch({ type: 'UPDATE_EXPLAIN', text, confidence, selfChecked })
              }
              onContinue={() => dispatch({ type: 'NEXT_STEP' })}
            />
          )}

          {state.currentStepIndex === 6 && (
            <Step7Mastery
              node={node}
              onRecordMastery={(choice, isCorrect, passMark) =>
                dispatch({ type: 'RECORD_MASTERY', choice, isCorrect, passMark })
              }
              onCodeChange={setCapturedCode}
              onErrorChange={setCapturedError}
              onAttempt={() => setLiveAttempts((a) => a + 1)}
              onContinue={() => dispatch({ type: 'NEXT_STEP' })}
            />
          )}

          {state.currentStepIndex === 7 && (
            <Step8Recall
              node={node}
              earnedXP={
                calculateMasteryScore({
                  attempts: state.totalAttempts,
                  hintsUsed: state.hintsUsedCount,
                  isFirstAttemptSuccess: state.totalAttempts === 1,
                  passMark: node.masteryCheck.passMark,
                }).earnedXP
              }
              onFinish={handleFinishMission}
            />
          )}
        </div>

        {/* RIGHT PANE (5 cols): Persistent Live Workbench (Scratchpad / Sage / Hints) */}
        <aside
          data-tour-target="tour-mission-workbench"
          className={`lg:col-span-5 border-l border-surface-border bg-surface-panel flex flex-col min-h-0 overflow-hidden ${
            effectiveMobileShowWorkbench ? 'flex' : 'hidden lg:flex'
          }`}
        >
          {/* Workbench Tabs */}
          <div className="h-10 px-3 border-b border-surface-border bg-surface-panel-alt/50 flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => {
                setRightTab('scratchpad');
                onWorkbenchInteraction?.();
              }}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-code transition-colors ${
                effectiveRightTab === 'scratchpad'
                  ? 'bg-surface-panel text-text-primary border border-surface-border font-semibold'
                  : 'text-text-muted hover:text-text-primary'
              }`}
            >
              <Terminal className="w-3.5 h-3.5 text-brand-copper" />
              <span>Scratchpad</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setRightTab('hints');
                onWorkbenchInteraction?.();
              }}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-code transition-colors ${
                effectiveRightTab === 'hints'
                  ? 'bg-surface-panel text-text-primary border border-surface-border font-semibold'
                  : 'text-text-muted hover:text-text-primary'
              }`}
            >
              <Lightbulb className="w-3.5 h-3.5 text-led-amber" />
              <span>Hints (3)</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setRightTab('sage');
                onWorkbenchInteraction?.();
              }}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-code transition-colors ${
                effectiveRightTab === 'sage'
                  ? 'bg-surface-panel text-text-primary border border-surface-border font-semibold'
                  : 'text-text-muted hover:text-text-primary'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-led-cyan" />
              <span>Sage AI</span>
            </button>
          </div>

          {/* Tab Body */}
          <div className="flex-1 overflow-y-auto p-3 sm:p-4 pb-20 lg:pb-4 space-y-3">
            {effectiveRightTab === 'scratchpad' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-code text-text-muted">
                    Live Python 3.12 Tinker Pad (Ctrl+Enter)
                  </span>
                  <button
                    type="button"
                    disabled={isRunningScratch}
                    onClick={handleRunScratchpad}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-brand-copper text-white text-xs font-code font-semibold hover:brightness-110 disabled:opacity-50"
                  >
                    {isRunningScratch ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Play className="w-3.5 h-3.5 fill-current" />
                    )}
                    <span>Run</span>
                  </button>
                </div>

                <CodeEditor
                  value={scratchCode}
                  onChange={setScratchCode}
                  onRun={handleRunScratchpad}
                  minHeight="220px"
                />

                {scratchOutput && (
                  <div className="p-3 rounded-md bg-surface-desktop border border-surface-border font-code text-xs text-led-emerald whitespace-pre-wrap">
                    {scratchOutput}
                  </div>
                )}

                {scratchError && <TracebackDemystifier rawTraceback={scratchError} />}
              </div>
            )}

            {effectiveRightTab === 'hints' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-text-primary">
                    3-Tier Offline Hint Ladder
                  </span>
                  {revealedHints < node.freeCode.hints.length && (
                    <button
                      type="button"
                      onClick={() => setRevealedHints((h) => Math.min(h + 1, node.freeCode.hints.length))}
                      className="text-[11px] font-code text-brand-copper hover:underline"
                    >
                      Reveal Next Hint →
                    </button>
                  )}
                </div>

                {node.freeCode.hints.slice(0, revealedHints).map((hint, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-md bg-surface-panel-alt border border-surface-border space-y-1"
                  >
                    <span className="text-[10px] font-code uppercase text-led-amber">
                      Hint Tier {idx + 1}
                    </span>
                    <p className="text-xs text-text-primary leading-relaxed">{t(hint)}</p>
                  </div>
                ))}

                <div className="p-3 rounded-md bg-led-amber/10 border border-led-amber/30 space-y-1">
                  <span className="text-[10px] font-code uppercase text-led-amber">
                    Idhu enna? (Tanglish Intuition)
                  </span>
                  <p className="text-xs text-text-primary leading-relaxed">
                    {node.concept.tanglishCard.ta}
                  </p>
                </div>
              </div>
            )}

            {effectiveRightTab === 'sage' && (
              <div className="h-full min-h-[380px]">
                <SageChatWindow apiKey={profile?.settings.sageApiKey} context={sageContext} />
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
