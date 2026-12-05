import type { BilingualString } from '../../i18n/types';
import type { ParsonsBlock, WiringBlock, WiringConnection } from '../../content/types';

export type BlueprintMode = 'parsons' | 'wiring';

export interface ParsonsPuzzleProps {
  prompt: BilingualString;
  scrambledBlocks: ParsonsBlock[];
  canonicalOrder: string[];
  requiredIndents?: Record<string, number>;
  onSuccess: () => void;
  onAttemptFail: () => void;
}

export interface ArchitectureWiringProps {
  prompt: BilingualString;
  blocks: WiringBlock[];
  correctConnections: WiringConnection[];
  onSuccess: () => void;
  onAttemptFail: () => void;
}

export interface BlueprintWorkbenchProps {
  mode: BlueprintMode;
  parsonsConfig?: ParsonsPuzzleProps;
  wiringConfig?: ArchitectureWiringProps;
}
