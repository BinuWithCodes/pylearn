import { ParsonsPuzzle } from './parsons/ParsonsPuzzle';
import { ArchitectureWiring } from './wiring/ArchitectureWiring';
import type { BlueprintWorkbenchProps } from './types';

export function BlueprintWorkbench({ mode, parsonsConfig, wiringConfig }: BlueprintWorkbenchProps) {
  if (mode === 'parsons' && parsonsConfig) {
    return <ParsonsPuzzle {...parsonsConfig} />;
  }

  if (mode === 'wiring' && wiringConfig) {
    return <ArchitectureWiring {...wiringConfig} />;
  }

  return (
    <div className="p-6 text-center text-text-muted text-xs font-ui">
      Workbench configuration not loaded.
    </div>
  );
}

export { ParsonsPuzzle } from './parsons/ParsonsPuzzle';
export { ArchitectureWiring } from './wiring/ArchitectureWiring';
export type { BlueprintWorkbenchProps, BlueprintMode } from './types';
