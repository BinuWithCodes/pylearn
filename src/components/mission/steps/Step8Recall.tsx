import { CheckCircle2, RotateCcw, Sparkles, Award } from 'lucide-react';
import { useLanguage } from '../../../i18n';
import { Button, Card } from '../../ui';
import type { ConceptNode } from '../../../content/types';

interface Step8RecallProps {
  node: ConceptNode;
  earnedXP: number;
  onFinish: () => void;
}

export function Step8Recall({ node, earnedXP, onFinish }: Step8RecallProps) {
  const { t } = useLanguage();

  return (
    <div className="space-y-5 max-w-2xl mx-auto text-center select-none py-4">
      {/* Celebration Icon */}
      <div className="w-16 h-16 rounded-2xl bg-led-emerald/15 border border-led-emerald/50 flex items-center justify-center mx-auto text-led-emerald shadow-[0_0_24px_rgba(52,211,153,0.4)] animate-in zoom-in-75 duration-300">
        <Sparkles className="w-8 h-8" />
      </div>

      <div className="space-y-1">
        <h2 className="text-xl font-bold text-text-primary font-ui">
          Mission Mastered!
        </h2>
        <p className="text-xs text-text-secondary font-ui">
          {t(node.title)} has been verified and logged in your Evidence Locker.
        </p>
      </div>

      {/* XP & Mastery Summary */}
      <div className="flex items-center justify-center gap-4 py-2">
        <div className="px-3.5 py-1.5 rounded-xl bg-surface-panel-alt border border-surface-border flex items-center gap-2">
          <Award className="w-4 h-4 text-led-cyan" />
          <span className="text-xs font-code font-bold text-led-cyan">
            +{earnedXP} XP Earned
          </span>
        </div>

        <div className="px-3.5 py-1.5 rounded-xl bg-surface-panel-alt border border-surface-border flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-led-emerald" />
          <span className="text-xs font-code font-bold text-led-emerald">
            Mastery ≥ 85%
          </span>
        </div>
      </div>

      {/* Registered FSRS Active Recall Card */}
      <Card className="text-left bg-surface-desktop border-surface-border p-4 space-y-3">
        <div className="flex items-center gap-2 text-[10px] font-code uppercase text-led-amber tracking-wider font-bold">
          <RotateCcw className="w-3.5 h-3.5" />
          <span>FSRS Morning Standup Card Registered</span>
        </div>

        <div className="space-y-2 text-xs font-ui">
          <div>
            <div className="text-[10px] text-text-muted uppercase font-code">Prompt:</div>
            <div className="text-text-primary font-medium mt-0.5">{t(node.fsrsCard.front)}</div>
          </div>

          <div className="pt-2 border-t border-surface-border/50">
            <div className="text-[10px] text-text-muted uppercase font-code">Memory Answer:</div>
            <div className="text-text-secondary mt-0.5">{t(node.fsrsCard.back)}</div>
          </div>
        </div>
      </Card>

      {/* Finish CTA */}
      <div className="pt-4">
        <Button
          variant="primary"
          size="lg"
          className="w-full sm:w-auto px-8"
          icon={<CheckCircle2 className="w-4 h-4" />}
          onClick={onFinish}
        >
          Return to Workstation
        </Button>
      </div>
    </div>
  );
}
