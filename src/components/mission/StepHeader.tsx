import { Check, Eye, Film, Hammer, ShieldCheck } from 'lucide-react';
import type { StepIndex } from '../../content/types';

interface StepHeaderProps {
  currentStepIndex: StepIndex;
  completedSteps: number[];
  onSelectStep: (step: StepIndex) => void;
}

interface ActDef {
  id: number;
  title: string;
  icon: typeof Eye;
  steps: { index: StepIndex; label: string }[];
}

const ACTS: ActDef[] = [
  {
    id: 1,
    title: '1. Intuition & Predict',
    icon: Eye,
    steps: [
      { index: 0, label: 'Hook & Concept' },
      { index: 1, label: 'Predict' },
    ],
  },
  {
    id: 2,
    title: '2. Theater & Blueprint',
    icon: Film,
    steps: [
      { index: 2, label: 'Code Theater' },
      { index: 3, label: 'Blueprint' },
    ],
  },
  {
    id: 3,
    title: '3. Build & Repair',
    icon: Hammer,
    steps: [{ index: 4, label: 'Scaffold & Code' }],
  },
  {
    id: 4,
    title: '4. Defend & Lock In',
    icon: ShieldCheck,
    steps: [
      { index: 5, label: 'Explain' },
      { index: 6, label: 'Mastery (85%+)' },
      { index: 7, label: 'FSRS Recall' },
    ],
  },
];

export function StepHeader({ currentStepIndex, completedSteps, onSelectStep }: StepHeaderProps) {
  const completedSet = new Set(completedSteps);
  const maxAccessible = Math.max(...completedSteps, 0) + 1;

  const activeAct = ACTS.find((a) => a.steps.some((s) => s.index === currentStepIndex)) ?? ACTS[0];

  return (
    <div className="w-full bg-surface-panel-alt/70 border-b border-surface-border px-3 sm:px-5 py-2 select-none shrink-0 space-y-2">
      {/* 4-Act Top Track */}
      <div className="flex items-center gap-1.5 overflow-x-auto">
        {ACTS.map((act) => {
          const Icon = act.icon;
          const isActCurrent = act.id === activeAct.id;
          const isActDone = act.steps.every((s) => completedSet.has(s.index));
          const firstStep = act.steps[0].index;
          const canJump = act.steps.some((s) => completedSet.has(s.index) || s.index <= maxAccessible);

          return (
            <button
              key={act.id}
              type="button"
              disabled={!canJump}
              onClick={() => onSelectStep(firstStep)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-code transition-colors shrink-0 border ${
                isActCurrent
                  ? 'bg-brand-copper/15 border-brand-copper text-brand-copper font-semibold'
                  : isActDone
                    ? 'bg-led-emerald/10 border-led-emerald/40 text-led-emerald'
                    : canJump
                      ? 'bg-surface-panel border-surface-border text-text-secondary hover:text-text-primary'
                      : 'bg-surface-panel/40 border-surface-border/50 text-text-muted opacity-50 cursor-not-allowed'
              }`}
            >
              {isActDone ? (
                <Check className="w-3.5 h-3.5 stroke-[2.5]" />
              ) : (
                <Icon className="w-3.5 h-3.5" />
              )}
              <span>{act.title}</span>
            </button>
          );
        })}
      </div>

      {/* Sub-step Pills inside Active Act */}
      {activeAct.steps.length > 1 && (
        <div className="flex items-center gap-1.5">
          {activeAct.steps.map((sub) => {
            const isSubCurrent = currentStepIndex === sub.index;
            const isSubDone = completedSet.has(sub.index);
            const canSubJump = isSubDone || sub.index <= maxAccessible;

            return (
              <button
                key={sub.index}
                type="button"
                disabled={!canSubJump}
                onClick={() => onSelectStep(sub.index)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-code transition-colors ${
                  isSubCurrent
                    ? 'bg-surface-panel text-text-primary border border-surface-border-hover font-semibold'
                    : isSubDone
                      ? 'text-led-emerald hover:bg-led-emerald/10'
                      : canSubJump
                        ? 'text-text-muted hover:text-text-primary'
                        : 'text-text-muted/40 cursor-not-allowed'
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    isSubDone ? 'bg-led-emerald' : isSubCurrent ? 'bg-brand-copper' : 'bg-surface-border'
                  }`}
                />
                <span>{sub.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
