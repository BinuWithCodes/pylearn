import { useState } from 'react';
import { ShieldAlert, Zap, Award, Sparkles, CheckCircle2, RotateCcw, ChevronDown, ChevronUp, HeartHandshake } from 'lucide-react';
import { Button } from '../ui';
import { useLanguage } from '../../i18n';
import type { BossBattleDef } from '../../content/crises/boss-battles';
import { pyodideClient } from '../../runtime/pyodide-client';
import { CodeEditor } from '../editor/CodeEditor';
import { TracebackDemystifier } from '../diagnostics/TracebackDemystifier';

interface BossBattleWindowProps {
  boss: BossBattleDef;
  onVictory?: (badgeId: string, xp: number) => void;
}

export function BossBattleWindow({ boss, onVictory }: BossBattleWindowProps) {
  const { t } = useLanguage();
  const [code, setCode] = useState(boss.starterCode);
  const [bossHp, setBossHp] = useState(boss.initialHp);
  const [isDeploying, setIsDeploying] = useState(false);
  const [battleLog, setBattleLog] = useState<string | null>(null);
  const [traceback, setTraceback] = useState<string | null>(null);
  const [showConfidenceLap, setShowConfidenceLap] = useState(false);
  const [isDefeated, setIsDefeated] = useState(false);

  const handleDeployHotfix = async () => {
    setIsDeploying(true);
    setTraceback(null);
    setBattleLog('Executing production test harness in Pyodide...');

    try {
      const res = await pyodideClient.runTests(code, boss.testSuiteCode, boss.hiddenTestCode);

      if (res.allPassed) {
        setBossHp(0);
        setIsDefeated(true);
        setBattleLog('CRITICAL HIT! All visible + hidden production assertions passed. Crisis mitigated!');
        if (onVictory) {
          onVictory(boss.badgeRewardId, boss.xpReward);
        }
      } else {
        const allCases = [...(res.visibleTests || []), ...(res.hiddenTests || [])];
        const total = Math.max(1, allCases.length);
        const failed = allCases.filter((t) => !t.passed).length || total;
        const proportionalHp = Math.max(15, Math.round(boss.initialHp * (failed / total)));
        setBossHp((prev) => Math.min(prev, proportionalHp));

        if (res.stderr) {
          setTraceback(res.stderr);
        }
        const failMsg = allCases.find((t) => !t.passed)?.message || 'Assertion failed';
        setBattleLog(
          `Not yet (${total - failed}/${total} assertions passed): Boss took partial damage. ${failMsg}`
        );
      }
    } catch (e: unknown) {
      const msg = (e as Error).message;
      setTraceback(msg);
      setBattleLog(`Not yet: runtime exception intercepted. ${msg}`);
    } finally {
      setIsDeploying(false);
    }
  };

  const hpPercent = Math.max(0, Math.min(100, bossHp));

  return (
    <div className="p-4 bg-surface-panel-alt rounded-2xl border border-surface-border space-y-5 max-w-4xl mx-auto">
      {/* Boss Header & Health Bar */}
      <div className="space-y-3 pb-3 border-b border-surface-border">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ShieldAlert className={`w-5 h-5 ${isDefeated ? 'text-led-emerald' : 'text-led-violet animate-pulse'}`} />
            <div>
              <span className="text-[10px] font-code text-text-muted uppercase">
                {boss.phaseId} Engineering Crisis Boss
              </span>
              <h2 className="text-base font-bold text-text-primary">
                {t(boss.name)}
              </h2>
            </div>
          </div>

          <div className="text-right">
            <span className="text-xs font-code font-bold text-text-primary">
              Boss HP: {hpPercent}%
            </span>
          </div>
        </div>

        {/* Boss HP Bar */}
        <div className="w-full h-3 bg-surface-desktop rounded-full overflow-hidden border border-surface-border p-0.5">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              isDefeated
                ? 'bg-led-emerald'
                : hpPercent > 50
                ? 'bg-led-violet shadow-sm shadow-led-violet/50'
                : 'bg-led-amber shadow-sm shadow-led-amber/50'
            }`}
            style={{ width: `${hpPercent}%` }}
          />
        </div>
      </div>

      {/* Incident Brief Card */}
      <div className="p-3.5 rounded-xl bg-surface-desktop border border-surface-border space-y-1">
        <div className="text-[10px] font-code text-led-amber uppercase font-bold">
          🚨 Active Production Incident
        </div>
        <p className="text-xs text-text-primary leading-relaxed font-ui">
          {t(boss.incidentBrief)}
        </p>
      </div>

      {/* Diagnostic Weakness Hint + Confidence Lap */}
      <div className="p-3 rounded-xl bg-surface-desktop/70 border border-led-cyan/30 space-y-2.5">
        <div className="flex items-start gap-2.5">
          <Sparkles className="w-4 h-4 text-led-cyan shrink-0 mt-0.5" />
          <div className="space-y-0.5 flex-1">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-code text-led-cyan uppercase font-bold">
                Telemetry Diagnostic Clue
              </span>
              <button
                type="button"
                onClick={() => setShowConfidenceLap((v) => !v)}
                className="inline-flex items-center gap-1 text-[10px] font-code text-led-emerald hover:underline"
              >
                <HeartHandshake className="w-3 h-3" />
                <span>Confidence Lap</span>
                {showConfidenceLap ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
              </button>
            </div>
            <p className="text-xs text-text-secondary leading-relaxed">
              {t(boss.diagnosticWeaknessHint)}
            </p>
          </div>
        </div>

        {showConfidenceLap && (
          <div className="p-2.5 rounded-lg bg-led-emerald/10 border border-led-emerald/30 text-xs text-text-primary leading-relaxed">
            <span className="font-code text-[10px] font-bold uppercase text-led-emerald block mb-0.5">
              Zero-Pressure Warm-Up Intuition
            </span>
            {boss.confidenceLap
              ? t(boss.confidenceLap)
              : 'Read the first failing assertion, isolate the shared state or boundary condition, and test your hotfix iteratively — retries carry zero penalty.'}
          </div>
        )}
      </div>

      {/* Code Editor & Hotfix Deployment Area */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-code text-text-muted">
          <span>Python Hotfix Patch</span>
          <button
            type="button"
            onClick={() => {
              setCode(boss.starterCode);
              setTraceback(null);
              setBattleLog(null);
            }}
            className="hover:text-text-primary flex items-center gap-1 text-[11px]"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset Patch</span>
          </button>
        </div>

        <CodeEditor
          value={code}
          onChange={setCode}
          onRun={!isDefeated ? handleDeployHotfix : undefined}
          readOnly={isDefeated}
          minHeight="175px"
        />
      </div>

      {/* Battle Log Output */}
      {battleLog && (
        <div
          className={`p-3 rounded-xl border text-xs font-code ${
            isDefeated
              ? 'bg-led-emerald/10 border-led-emerald/40 text-led-emerald'
              : 'bg-led-amber/10 border-led-amber/40 text-text-primary'
          }`}
        >
          {battleLog}
        </div>
      )}

      {traceback && <TracebackDemystifier rawTraceback={traceback} />}

      {/* Victory Reward Showcase */}
      {isDefeated && (
        <div className="p-4 rounded-xl bg-led-emerald/10 border border-led-emerald/40 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-6 h-6 text-led-emerald" />
            <div>
              <div className="text-xs font-bold text-led-emerald uppercase font-code">
                Crisis Resolved! SDE-2 Discipline Proven
              </div>
              <div className="text-[11px] text-text-secondary">
                Rewarded +{boss.xpReward} XP & Badge Added to Evidence Locker.
              </div>
            </div>
          </div>
          <Award className="w-8 h-8 text-led-cyan" />
        </div>
      )}

      {/* Action Footer */}
      {!isDefeated && (
        <div className="flex justify-end pt-1">
          <Button
            variant="primary"
            size="md"
            onClick={handleDeployHotfix}
            disabled={isDeploying}
            className="text-xs font-code gap-1.5"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>{isDeploying ? 'Deploying Hotfix...' : 'Deploy Production Hotfix'}</span>
          </Button>
        </div>
      )}
    </div>
  );
}
