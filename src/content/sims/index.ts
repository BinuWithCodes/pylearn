import type { PySimDef } from '../sim-types';
import { p1SimMutableDefaults } from './p1-sim-mutable-defaults';
import { p1SimReferencesAliasing } from './p1-sim-references-aliasing';
import { p1SimShelfLists } from './p1-sim-shelf-lists';
import { p1SimHashMaps } from './p1-sim-hash-maps';
import { p1SimRobotGrid } from './p1-sim-robot-grid';

export const bigOPlaygroundSim: PySimDef = {
  id: 'big-o-playground',
  conceptId: 'p1-big-o-intuition',
  aliases: ['BigOPlayground'],
  engine: 'big-o',
  title: {
    en: 'Big-O Playground: Measure Operations at Kadai Scale',
    ta: 'Big-O Playground: Scale aagumbodhu speed eppadi maarum',
  },
  subtitle: {
    en: 'Compare O(1) dictionary lookups vs O(N) scans vs O(N²) loops with live Python trace benchmarks.',
    ta: 'O(1) dict lookup vs O(N) vs O(N²) steps-a live Python benchmark-la paarunga.',
  },
  initialMode: 'watch',
  code: `def check_duplicates(orders):
    seen = set()
    for order_id in orders:
        if order_id in seen:
            return True
        seen.add(order_id)
    return False

print(check_duplicates([101, 102, 103, 101]))`,
  kadaiAnalogy: {
    en: 'Scanning every shelf row for every order is O(N²); keeping an index set is O(N) overall.',
    ta: 'Ovvoru order-kum full shelf thedradhu O(N²); set vechu check panradhu O(N).',
  },
};

export const simulationCatalog: PySimDef[] = [
  p1SimReferencesAliasing,
  p1SimMutableDefaults,
  p1SimShelfLists,
  p1SimHashMaps,
  p1SimRobotGrid,
  bigOPlaygroundSim,
];

const SIM_ALIAS_MAP: Record<string, PySimDef> = {
  'shop-shelf-sim': p1SimShelfLists,
  'ShopShelfSim': p1SimShelfLists,
  'price-tag-hash-sim': p1SimHashMaps,
  'PriceTagHashSim': p1SimHashMaps,
  'code-robot-sim': p1SimRobotGrid,
  'CodeRobotSim': p1SimRobotGrid,
  'big-o-playground': bigOPlaygroundSim,
  'BigOPlayground': bigOPlaygroundSim,
  'mutable-meltdown-boss-sim': p1SimMutableDefaults,
  'traceback-reader-sim': p1SimReferencesAliasing,
  'pdb-walkthrough-sim': p1SimRobotGrid,
  'raw-http-parser-sim': p1SimShelfLists,
  'timeout-boss-sim': bigOPlaygroundSim,
  'debugging-dungeon-422-sim': p1SimHashMaps,
  'zeroday-probe-boss-sim': p1SimMutableDefaults,
  'terminal-nav-sim': p1SimRobotGrid,
  'filesystem-sim': p1SimShelfLists,
  'linux-pipes-sim': p1SimRobotGrid,
  'venv-isolation-sim': p1SimReferencesAliasing,
  'merge-conflict-boss-sim': p1SimReferencesAliasing,
};

export function getSimulationById(id: string): PySimDef | undefined {
  return (
    simulationCatalog.find(
      (sim) => sim.id === id || sim.conceptId === id || sim.aliases?.includes(id)
    ) ?? SIM_ALIAS_MAP[id]
  );
}

export * from '../sim-types';
export {
  p1SimMutableDefaults,
  p1SimReferencesAliasing,
  p1SimShelfLists,
  p1SimHashMaps,
  p1SimRobotGrid,
};
