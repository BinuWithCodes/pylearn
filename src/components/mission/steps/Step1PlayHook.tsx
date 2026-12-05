import { useState } from 'react';
import { Lightbulb, ArrowRight, Sparkles, Terminal, PlaySquare, Play } from 'lucide-react';
import { useLanguage } from '../../../i18n';
import { Button, Card } from '../../ui';
import type { ConceptNode } from '../../../content/types';
import { getSimulationById } from '../../../content/sims';
import { getExplainerById } from '../../../content/explainers';
import { getRelevantGlossaryTerms } from '../../../content/glossary';
import { curriculumMap } from '../../../content/curriculum-map';
import { InteractiveSimHost } from '../../sims/InteractiveSimHost';
import { BigOPlayground } from '../../sims/microworlds/BigOPlayground';
import { ShopShelfSim } from '../../sims/microworlds/ShopShelfSim';
import { PriceTagHashSim } from '../../sims/microworlds/PriceTagHashSim';
import { CodeRobotSim } from '../../sims/microworlds/CodeRobotSim';
import { Explainer } from '../../explainer/Explainer';
import { CodeEditor } from '../../editor/CodeEditor';
import { TracebackDemystifier } from '../../diagnostics/TracebackDemystifier';
import { GitTerminalSim } from '../../workmodes/GitTerminalSim';
import { AsgiTesterPanel } from '../../ide/AsgiTesterPanel';
import { pyodideClient } from '../../../runtime/pyodide-client';

interface Step1PlayHookProps {
  node: ConceptNode;
  onContinue: () => void;
}

export function Step1PlayHook({ node, onContinue }: Step1PlayHookProps) {
  const { t, language } = useLanguage();
  const [showInlineTanglish, setShowInlineTanglish] = useState(false);

  // Resolve simId / explainerId from curriculumMap or node metadata
  const mapNode =
    curriculumMap.phases.flatMap((p) => p.nodes).find((n) => n.id === node.id) ||
    curriculumMap.algorithmArena.sections.flatMap((s) => s.nodes).find((n) => n.id === node.id);

  const matchedSim =
    getSimulationById(node.id) ||
    (mapNode?.simId ? getSimulationById(mapNode.simId) : undefined);

  const matchedExplainer =
    (node.concept.explainerId ? getExplainerById(node.concept.explainerId) : undefined) ||
    (mapNode?.explainerId ? getExplainerById(mapNode.explainerId) : undefined);

  // Interactive Quick-Poke fallback when no full PySimLab/Explainer is matched
  const [pokeCode, setPokeCode] = useState(
    node.concept.tinkerSnippet || node.playFirstHook.initialSnippet || ''
  );
  const [pokeOutput, setPokeOutput] = useState<string | null>(null);
  const [pokeError, setPokeError] = useState<string | null>(null);
  const [isPoking, setIsPoking] = useState(false);

  const isRunnablePython =
    pokeCode.trim().length > 0 && !pokeCode.trim().startsWith('$') && !pokeCode.trim().startsWith('GET ');

  const handleRunPoke = async () => {
    setIsPoking(true);
    setPokeOutput(null);
    setPokeError(null);
    try {
      const res = await pyodideClient.runCode(pokeCode);
      setPokeOutput(res.stdout || '(Executed cleanly)');
    } catch (e: unknown) {
      const err = e as Error & { rawTraceback?: string };
      setPokeError(err.rawTraceback || err.message);
    } finally {
      setIsPoking(false);
    }
  };

  const tanglishText = node.concept.tanglishCard.ta || node.concept.tanglishCard.en;
  const englishText = node.concept.tanglishCard.en;

  const autoCheatSheet =
    node.concept.cheatSheet && node.concept.cheatSheet.length > 0
      ? node.concept.cheatSheet
      : getRelevantGlossaryTerms(
          node.tags,
          `${node.title.en} ${node.concept.plain.en} ${node.kadaiTieIn}`,
          4
        ).map((g) => ({
          term: g.term,
          fullForm: g.fullForm ?? g.category,
          meaning: language === 'ta' ? g.tanglishExplanation : g.englishDefinition,
        }));

  return (
    <div className="space-y-5 max-w-3xl mx-auto">
      {/* 1. Compact Play-First Hook Header */}
      <Card className="bg-surface-panel-alt border-surface-border">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2 text-xs font-code text-led-cyan uppercase tracking-wider font-bold">
            <Sparkles className="w-4 h-4 text-led-amber" />
            <span>Step 1: Try It First &amp; Mental Model</span>
          </div>
          <span className="text-[10px] font-code px-2 py-0.5 rounded bg-surface-panel border border-surface-border text-led-emerald">
            {node.phase} • ~{node.estimatedMinutes} mins
          </span>
        </div>

        <div className="text-[11px] font-code text-led-amber mb-1 font-semibold">
          {language === 'ta' ? '🏪 Kadai Shop-la Idhu Yen Mukkiyam:' : '🏪 Why This Matters in Kadai:'}
        </div>
        <p className="text-sm font-semibold text-text-primary leading-relaxed font-ui mb-1.5">
          {node.kadaiTieIn}
        </p>
        <p className="text-xs text-text-secondary leading-relaxed font-ui">
          {t(node.playFirstHook.prompt)}
        </p>
      </Card>

      {/* 2. PLAY-FIRST INTERACTIVE ENGINE (Sim -> Explainer -> Live Python Quick-Poke) */}
      {node.phase === 'P0' && !matchedExplainer && <GitTerminalSim />}

      {matchedSim && node.phase !== 'P0' && (
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-code text-led-cyan uppercase font-bold tracking-wider">
            <PlaySquare className="w-4 h-4" />
            <span>Play First: Interactive PySimLab X-Ray</span>
          </div>
          {matchedSim.engine === 'big-o' ? (
            <BigOPlayground />
          ) : (
            <InteractiveSimHost simulation={matchedSim} />
          )}
          {matchedSim.engine === 'shop-shelf' && mapNode?.simId === 'shop-shelf-sim' && <ShopShelfSim />}
          {matchedSim.engine === 'price-tag-hash' && <PriceTagHashSim />}
          {matchedSim.engine === 'code-robot' && mapNode?.simId === 'code-robot-sim' && <CodeRobotSim />}
        </div>
      )}

      {!matchedSim && matchedExplainer && (
        <Explainer key={matchedExplainer.id} explainer={matchedExplainer} />
      )}

      {!matchedSim && !matchedExplainer && node.phase !== 'P0' && pokeCode.trim().startsWith('$') && (
        <GitTerminalSim />
      )}

      {!matchedSim && !matchedExplainer && pokeCode && node.phase === 'P3' && pokeCode.includes('FastAPI') && (
        <AsgiTesterPanel code={pokeCode} />
      )}

      {!matchedSim && !matchedExplainer && pokeCode && node.phase !== 'P0' && !(node.phase === 'P3' && pokeCode.includes('FastAPI')) && (
        <div className="p-3.5 rounded-xl bg-surface-panel-alt border border-surface-border space-y-2.5">
          <div className="flex items-center justify-between text-[11px] font-code text-led-emerald uppercase font-bold">
            <span className="flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5" />
              <span>Play-First Sandbox (Edit &amp; Run)</span>
            </span>
            {isRunnablePython && (
              <Button
                variant="primary"
                size="sm"
                onClick={handleRunPoke}
                disabled={isPoking}
                icon={<Play className="w-3 h-3" />}
                className="text-xs font-code"
              >
                {isPoking ? 'Running...' : 'Run in Python'}
              </Button>
            )}
          </div>

          {isRunnablePython ? (
            <CodeEditor
              value={pokeCode}
              onChange={setPokeCode}
              onRun={handleRunPoke}
              minHeight="110px"
            />
          ) : (
            <pre className="p-3 rounded-lg bg-surface-desktop border border-surface-border font-code text-xs text-led-cyan overflow-x-auto">
              {pokeCode}
            </pre>
          )}

          {pokeError && <TracebackDemystifier rawTraceback={pokeError} />}
          {pokeOutput && (
            <pre className="p-2.5 rounded-lg bg-surface-desktop border border-led-emerald/40 font-code text-xs text-led-emerald overflow-x-auto">
              {pokeOutput}
            </pre>
          )}
        </div>
      )}

      {/* 3. HOW IT WORKS: Concise Mental Model + Real-World Analogy */}
      <div className="space-y-2.5">
        {language === 'en' && (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setShowInlineTanglish((v) => !v)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-led-amber/40 bg-led-amber/10 text-led-amber text-[11px] font-code hover:bg-led-amber/20 transition-colors"
            >
              <Sparkles className="w-3 h-3" />
              <span>{showInlineTanglish ? 'Hide Tanglish Meaning' : 'Idhu enna? (Explain in Tanglish)'}</span>
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <Card className="space-y-1.5 border-l-2 border-l-led-cyan">
            <div className="text-[10px] uppercase font-code text-led-cyan tracking-wider font-semibold">
              ⚙️ HOW IT WORKS (Plain Idea)
            </div>
            <p className="text-xs text-text-primary leading-relaxed font-ui whitespace-pre-line">
              {t(node.concept.plain)}
            </p>
            {language === 'en' && showInlineTanglish && (
              <p className="text-[11px] text-led-amber leading-relaxed font-ui pt-2 border-t border-surface-border/60 whitespace-pre-line">
                🗣️ {node.concept.plain.ta}
              </p>
            )}
          </Card>

          <Card className="space-y-1.5 border-l-2 border-l-led-amber">
            <div className="text-[10px] uppercase font-code text-led-amber tracking-wider font-semibold">
              🏪 REAL-WORLD ANALOGY
            </div>
            <p className="text-xs text-text-primary leading-relaxed font-ui whitespace-pre-line">
              {t(node.concept.analogy)}
            </p>
            {language === 'en' && showInlineTanglish && (
              <p className="text-[11px] text-led-amber leading-relaxed font-ui pt-2 border-t border-surface-border/60 whitespace-pre-line">
                🗣️ {node.concept.analogy.ta}
              </p>
            )}
          </Card>
        </div>
      </div>

      {/* 4. "Idhu Enna?" Tanglish Intuition Card */}
      <div className="border border-led-cyan/40 rounded-xl p-4 bg-gradient-to-br from-surface-panel to-surface-panel-alt space-y-2 shadow-sm">
        <div className="flex items-center gap-2 text-xs font-semibold text-led-cyan font-ui">
          <Lightbulb className="w-4 h-4 text-led-amber shrink-0" />
          <span>Idhu Enna? (Easy Tanglish Takeaway)</span>
        </div>

        <p className="text-xs text-text-primary leading-relaxed font-ui font-medium bg-surface-desktop/70 p-2.5 rounded-lg border border-surface-border/80 whitespace-pre-line">
          🗣️ <span className="text-led-cyan font-semibold">Tanglish:</span> {tanglishText}
        </p>

        {englishText && englishText !== tanglishText && (
          <p className="text-[11px] text-text-secondary leading-relaxed font-ui px-1 whitespace-pre-line">
            <span className="font-code text-text-muted">English Tip: </span>{englishText}
          </p>
        )}
      </div>

      {/* Key Terms Quick Reference (explicit or auto-matched from beginner glossary) */}
      {autoCheatSheet.length > 0 && (
        <div className="p-3.5 rounded-xl bg-surface-panel-alt border border-surface-border space-y-2">
          <div className="text-xs font-code text-led-cyan font-bold uppercase tracking-wider">
            📋 Key Terms Quick Reference (No Jargon)
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-xs font-ui">
            {autoCheatSheet.map((item, idx) => (
              <div key={idx} className="p-2.5 rounded bg-surface-desktop border border-surface-border space-y-0.5">
                <div className="font-code font-bold text-led-cyan text-xs">{item.term}</div>
                <div className="font-semibold text-text-primary text-[11px]">{item.fullForm}</div>
                <div className="text-[11px] text-text-secondary leading-snug">{item.meaning}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Next Step CTA */}
      <div className="flex justify-between items-center pt-3 border-t border-surface-border/50">
        <span className="text-xs text-text-muted font-ui">
          Next: Predict the outcome to test your intuition
        </span>
        <Button
          variant="primary"
          size="md"
          icon={<ArrowRight className="w-4 h-4" />}
          onClick={onContinue}
        >
          Proceed to Predict
        </Button>
      </div>
    </div>
  );
}
