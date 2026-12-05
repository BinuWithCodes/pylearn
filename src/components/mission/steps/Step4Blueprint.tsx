import { useState } from 'react';
import { Network, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '../../ui';
import { BlueprintWorkbench } from '../../blueprint/BlueprintWorkbench';
import { NotYetRecovery } from '../NotYetRecovery';
import type { ConceptNode } from '../../../content/types';

interface Step4BlueprintProps {
  node: ConceptNode;
  onSuccess: (order: string[], indents: Record<string, number>) => void;
  onContinue: () => void;
}

export function Step4Blueprint({ node, onSuccess, onContinue }: Step4BlueprintProps) {
  const [passed, setPassed] = useState(false);
  const [failedAttempt, setFailedAttempt] = useState(false);

  const handleAssemblySuccess = () => {
    setPassed(true);
    setFailedAttempt(false);
    onSuccess(node.parsons.canonicalOrder, node.parsons.requiredIndents ?? {});
  };

  const handleAssemblyFail = () => {
    setFailedAttempt(true);
  };

  const usesWiring = Boolean(node.architectureWiring);

  return (
    <div className="space-y-5 max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-2 text-xs font-code text-led-cyan uppercase tracking-wider font-bold">
        <Network className="w-4 h-4" />
        <span>
          Step 4: Blueprint Workbench {usesWiring ? '(Architecture Wiring)' : '(Parsons Assembly)'}
        </span>
      </div>

      {/* Interactive Blueprint Canvas */}
      {usesWiring && node.architectureWiring ? (
        <BlueprintWorkbench
          mode="wiring"
          wiringConfig={{
            prompt: node.architectureWiring.prompt,
            blocks: node.architectureWiring.blocks,
            correctConnections: node.architectureWiring.correctConnections,
            onSuccess: handleAssemblySuccess,
            onAttemptFail: handleAssemblyFail,
          }}
        />
      ) : (
        <BlueprintWorkbench
          mode="parsons"
          parsonsConfig={{
            prompt: node.parsons.prompt,
            scrambledBlocks: node.parsons.scrambledBlocks,
            canonicalOrder: node.parsons.canonicalOrder,
            requiredIndents: node.parsons.requiredIndents,
            onSuccess: handleAssemblySuccess,
            onAttemptFail: handleAssemblyFail,
          }}
        />
      )}

      {/* Feedback States */}
      {failedAttempt && !passed && (
        <NotYetRecovery
          altExplanation={node.notYet.altExplanation}
          customFeedback={{
            en: 'Check both the line sequence and Python indentations. Blocks inside function/if must be indented.',
            ta: 'Line sequence apram indentation rendayum check pannunga. if/function kulla irukkura line indent aaganum.',
          }}
          onTryAgain={() => setFailedAttempt(false)}
        />
      )}

      {passed && (
        <div className="bg-led-emerald/10 border border-led-emerald/50 rounded-2xl p-4 flex items-center justify-between gap-4 animate-in fade-in duration-fast">
          <div className="flex items-center gap-2 text-xs font-bold text-led-emerald font-ui">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Assembly verified! Your tactile code structure is solid.</span>
          </div>

          <Button
            variant="primary"
            size="md"
            icon={<ArrowRight className="w-4 h-4" />}
            onClick={onContinue}
          >
            Continue to Live Repair
          </Button>
        </div>
      )}
    </div>
  );
}
