import { useState, useMemo } from 'react';
import { X, CheckCircle2, Sparkles, Brain, Code2 } from 'lucide-react';
import { Button } from '../ui';
import { fsrsEngine, Rating, type FlashCard } from '../../engine/fsrs';
import { CodeEditor } from '../editor/CodeEditor';
import { TracebackDemystifier } from '../diagnostics/TracebackDemystifier';
import { pyodideClient } from '../../runtime/pyodide-client';

interface MorningStandupModalProps {
  isOpen: boolean;
  embedded?: boolean;
  savedCards?: FlashCard[];
  onSaveCards?: (cards: FlashCard[]) => void;
  onClose: () => void;
  onCompleteStandup?: (xpEarned: number) => void;
}

const DEFAULT_STANDUP_CARDS: FlashCard[] = [
  fsrsEngine.createNewCard(
    'sc-1',
    'p1-mutable-defaults',
    'Why is `def checkout(cart=[])` a defect in Python backend services?',
    'Default arguments are evaluated once at function definition time. Every customer calling `checkout()` without an argument shares the exact same list instance in heap memory.',
    'Function create aagumbodhe oru list memory-la fix aaidum. Argument tharala na ella customer-um adhey list-a share pannuvanga!'
  ),
  fsrsEngine.createNewCard(
    'sc-2',
    'p1-dicts-sets',
    'Why is `item in my_set` O(1) while `item in my_list` is O(N)?',
    'Sets compute hash(item) to jump directly to a bucket offset in O(1) time. Lists scan sequentially element by element in O(N) time.',
    'Set hash compute panni direct bucket-kku pogum; list line-a ovvonna thedum!'
  ),
];

const COLD_START_STARTER = `def isolate_cart(item, cart=[]):
    # Fix this cold-start bug so each call gets an independent list
    cart.append(item)
    return cart`;

const COLD_START_TESTS = `a = isolate_cart("rice")
b = isolate_cart("dal")
assert a == ["rice"]
assert b == ["dal"]
assert a is not b`;

export function MorningStandupModal({
  isOpen,
  embedded = false,
  savedCards = [],
  onSaveCards,
  onClose,
  onCompleteStandup,
}: MorningStandupModalProps) {
  const initialPool = useMemo(() => {
    const source = savedCards.length > 0 ? savedCards : DEFAULT_STANDUP_CARDS;
    const due = fsrsEngine.filterDueCards(source);
    return due.length > 0 ? due : source;
  }, [savedCards]);

  const [cards, setCards] = useState<FlashCard[]>(initialPool);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnswerRevealed, setIsAnswerRevealed] = useState(false);
  const [showTanglishNudge, setShowTanglishNudge] = useState(false);
  const [phase, setPhase] = useState<'cards' | 'cold-start' | 'done'>('cards');
  const [xpAwardedThisSession, setXpAwardedThisSession] = useState(false);

  // Cold-start micro-repair state (anti-blank-page practice)
  const [repairCode, setRepairCode] = useState(COLD_START_STARTER);
  const [repairError, setRepairError] = useState<string | null>(null);
  const [repairPassed, setRepairPassed] = useState(false);
  const [isRunningRepair, setIsRunningRepair] = useState(false);

  if (!isOpen) return null;

  const currentCard = cards[currentIndex];

  const handleRate = (rating: Rating) => {
    if (!currentCard) return;

    const updated = fsrsEngine.scheduleReview(currentCard, rating);
    const newCards = [...cards];
    newCards[currentIndex] = updated;
    setCards(newCards);

    if (onSaveCards) {
      const merged = (savedCards.length > 0 ? savedCards : DEFAULT_STANDUP_CARDS).map((c) =>
        c.id === updated.id ? updated : c
      );
      if (!merged.some((c) => c.id === updated.id)) merged.push(updated);
      onSaveCards(merged);
    }

    setIsAnswerRevealed(false);
    setShowTanglishNudge(false);

    if (currentIndex + 1 < cards.length) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setPhase('cold-start');
    }
  };

  const handleRunColdStartRepair = async () => {
    setIsRunningRepair(true);
    setRepairError(null);
    try {
      const res = await pyodideClient.runTests(repairCode, COLD_START_TESTS);
      if (res.allPassed) {
        setRepairPassed(true);
        setPhase('done');
        if (onCompleteStandup && !xpAwardedThisSession) {
          setXpAwardedThisSession(true);
          onCompleteStandup(40);
        }
      } else {
        setRepairError(res.visibleTests.find((t) => !t.passed)?.message || 'Not yet: Check isolation between calls.');
      }
    } catch (e: unknown) {
      const err = e as Error & { rawTraceback?: string };
      setRepairError(err.rawTraceback || err.message);
    } finally {
      setIsRunningRepair(false);
    }
  };

  const handleFinishCardsOnly = () => {
    setPhase('done');
    if (onCompleteStandup && !xpAwardedThisSession) {
      setXpAwardedThisSession(true);
      onCompleteStandup(30);
    }
  };

  return (
    <div
      role={embedded ? 'region' : 'dialog'}
      aria-modal={embedded ? undefined : 'true'}
      aria-label="Morning Standup Recall Queue"
      className={
        embedded
          ? 'w-full'
          : 'fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4'
      }
    >
      <div
        data-tour-target="tour-standup-queue"
        className={
          embedded
            ? 'w-full bg-surface-panel rounded-lg border border-surface-border p-4 sm:p-6 space-y-5'
            : 'w-full max-w-lg bg-surface-panel-alt rounded-2xl border border-surface-border shadow-2xl p-4 sm:p-6 space-y-5 max-h-[90dvh] overflow-y-auto'
        }
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-surface-border">
          <div className="flex items-center gap-2">
            <Brain className="w-5 h-5 text-led-cyan" />
            <div>
              <h3 className="text-sm font-bold text-text-primary">
                Morning Standup Recall Queue (FSRS)
              </h3>
              <p className="text-xs text-text-secondary">
                Daily 5-minute active recall for high retention
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="text-text-muted hover:text-text-primary transition-colors p-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {phase === 'cards' && currentCard ? (
          <div className="space-y-4">
            {/* Progress bar */}
            <div className="flex items-center justify-between text-xs font-code text-text-muted">
              <span>CARD {currentIndex + 1} OF {cards.length}</span>
              <span>Stability: {currentCard.cardState.stability.toFixed(1)}d</span>
            </div>

            {/* Question card */}
            <div className="p-4 bg-surface-desktop rounded-xl border border-surface-border space-y-3">
              <span className="text-[10px] font-code px-2 py-0.5 rounded bg-led-cyan/10 text-led-cyan border border-led-cyan/20">
                Active Recall Prompt
              </span>
              <p className="text-sm font-medium text-text-primary leading-relaxed">
                {currentCard.question}
              </p>

              {/* Tanglish Nudge */}
              {showTanglishNudge ? (
                <div className="p-2.5 rounded-lg bg-led-amber/10 border border-led-amber/30 text-xs text-led-amber font-code">
                  💡 {currentCard.tanglishNudge}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowTanglishNudge(true)}
                  className="text-xs font-code text-led-amber hover:underline flex items-center gap-1"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Tanglish Nudge venuma?</span>
                </button>
              )}
            </div>

            {/* Answer Reveal Area */}
            {isAnswerRevealed ? (
              <div className="p-4 bg-surface-panel rounded-xl border border-surface-border space-y-3">
                <span className="text-[10px] font-code px-2 py-0.5 rounded bg-led-emerald/10 text-led-emerald border border-led-emerald/20">
                  Concept Truth
                </span>
                <p className="text-xs text-text-secondary leading-relaxed font-code">
                  {currentCard.answer}
                </p>

                {/* 4 FSRS Rating Buttons */}
                <div className="pt-2">
                  <span className="text-[11px] font-code text-text-muted block mb-2">
                    How well did you recall this?
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => handleRate(Rating.Again)}
                      className="text-xs font-code text-led-violet border-led-violet/30 hover:bg-led-violet/10"
                    >
                      Again
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => handleRate(Rating.Hard)}
                      className="text-xs font-code text-led-amber border-led-amber/30 hover:bg-led-amber/10"
                    >
                      Hard
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => handleRate(Rating.Good)}
                      className="text-xs font-code text-led-cyan border-led-cyan/30 hover:bg-led-cyan/10"
                    >
                      Good
                    </Button>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => handleRate(Rating.Easy)}
                      className="text-xs font-code text-led-emerald border-led-emerald/30 hover:bg-led-emerald/10"
                    >
                      Easy
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <Button
                variant="primary"
                onClick={() => setIsAnswerRevealed(true)}
                className="w-full text-xs font-code"
              >
                Reveal Answer & Test Recall
              </Button>
            )}
          </div>
        ) : phase === 'cold-start' ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs font-code">
              <span className="text-led-cyan font-bold flex items-center gap-1.5">
                <Code2 className="w-4 h-4" />
                <span>Cold-Start Micro-Repair (Zero Scaffolding)</span>
              </span>
              <span className="text-[10px] text-text-muted">+10 Bonus XP</span>
            </div>

            <p className="text-xs text-text-secondary leading-relaxed">
              Cards reviewed! Before wrapping up Standup, fix this 4-line Kadai defect directly in Python so syntax stays sharp.
            </p>

            <CodeEditor
              value={repairCode}
              onChange={setRepairCode}
              onRun={handleRunColdStartRepair}
              minHeight="130px"
            />

            {repairError && <TracebackDemystifier rawTraceback={repairError} />}

            <div className="flex items-center justify-between gap-2 pt-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleFinishCardsOnly}
                className="text-xs font-code text-text-muted"
              >
                Finish Recall Only (+30 XP)
              </Button>

              <Button
                variant="primary"
                size="sm"
                disabled={isRunningRepair}
                onClick={handleRunColdStartRepair}
                className="text-xs font-code"
              >
                {isRunningRepair ? 'Testing in Pyodide...' : 'Run & Complete Standup (+40 XP)'}
              </Button>
            </div>
          </div>
        ) : (
          /* Finished State */
          <div className="text-center py-6 space-y-4">
            <div className="w-12 h-12 mx-auto rounded-full bg-led-emerald/20 border border-led-emerald/40 flex items-center justify-center text-led-emerald">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-text-primary">
                Morning Standup Complete!
              </h4>
              <p className="text-xs text-text-secondary">
                FSRS memory stability updated and saved to your workstation profile.
              </p>
            </div>
            <div className="p-3 bg-surface-desktop rounded-xl border border-surface-border text-xs font-code text-led-cyan">
              +{repairPassed ? 40 : 30} XP awarded!
            </div>
            <Button variant="primary" onClick={onClose} className="w-full text-xs font-code">
              Return to Workstation
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
