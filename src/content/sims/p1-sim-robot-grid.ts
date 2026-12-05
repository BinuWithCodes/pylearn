import type { PySimDef } from '../sim-types';

export const p1SimRobotGrid: PySimDef = {
  id: 'p1-sim-robot-grid',
  conceptId: 'p1-loops-robot',
  engine: 'code-robot',
  title: {
    en: 'CodeRobot: Warehouse Loops & Flow Control',
    ta: 'CodeRobot: Warehouse Loops matrum Flow Control',
  },
  subtitle: {
    en: 'Guide Kadai warehouse bot using loops, break, continue, stacks and queues',
    ta: 'Kadai warehouse robot-a loops, break, continue vachu guide pannu',
  },
  initialMode: 'watch',
  code: [
    'for aisle in warehouse:',
    '    if aisle.is_blocked:',
    '        continue  # skip this aisle',
    '    if cart.is_full():',
    '        break     # finish picking early',
    '    cart.push(aisle.item)',
  ].join('\n'),
  kadaiAnalogy: {
    en: 'A stockroom robot rolling through aisles: `continue` skips an empty aisle, `break` returns to base immediately when the basket is full.',
    ta: 'Warehouse robot: `continue` pota empty aisle-a thaandi pogum, `break` pota basket niranjavudane stop aagi thirumbidum.',
  },
  poke: {
    variations: [
      {
        id: 'continue-demo',
        label: {
          en: 'Test continue (skip item)',
          ta: 'Test continue (skip item)',
        },
        codeSnippet: 'if item == "empty": continue',
        explanation: {
          en: 'Robot skips the rest of the current loop iteration and moves to the next grid position.',
          ta: 'Robot andha iteration-a skip panni adutha grid slot-ku pogum.',
        },
      },
      {
        id: 'break-demo',
        label: {
          en: 'Test break (stop loop)',
          ta: 'Test break (stop loop)',
        },
        codeSnippet: 'if steps >= 4: break',
        explanation: {
          en: 'Robot stops the loop immediately and exits to post-loop code.',
          ta: 'Robot udane loop-a stop panni veliya vanthudum.',
        },
      },
    ],
  },
  evidenceLockerEntry: 'Mastered loop mechanics, loop controls (break/continue), and LIFO/FIFO storage queues.',
};
