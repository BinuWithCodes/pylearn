import { Film, ArrowRight } from 'lucide-react';
import { Button } from '../../ui';
import type { ConceptNode } from '../../../content/types';
import { CodeTheater } from '../../explainer/CodeTheater';

interface Step3TheaterProps {
  node: ConceptNode;
  onContinue: () => void;
  onTinker?: () => void;
}

export function Step3Theater({ node, onContinue, onTinker }: Step3TheaterProps) {
  const { workedExample } = node;

  return (
    <div className="space-y-4 max-w-3xl mx-auto">
      {/* Step Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-code text-led-cyan uppercase tracking-wider font-bold">
          <Film className="w-4 h-4" />
          <span>Step 3: Code Theater (Worked Example)</span>
        </div>
      </div>

      {/* Code Theater Engine with Live Hijack & Tinker */}
      <CodeTheater
        title={workedExample.title}
        code={workedExample.code}
        steps={workedExample.steps}
        onTinkerHijack={() => {
          if (onTinker) onTinker();
        }}
      />

      {/* Next Step CTA */}
      <div className="flex justify-end pt-2">
        <Button
          variant="primary"
          size="md"
          icon={<ArrowRight className="w-4 h-4" />}
          onClick={onContinue}
        >
          Proceed to Blueprint Assembly
        </Button>
      </div>
    </div>
  );
}
