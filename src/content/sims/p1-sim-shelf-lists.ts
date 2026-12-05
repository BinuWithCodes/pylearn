import type { PySimDef } from '../sim-types';

export const p1SimShelfLists: PySimDef = {
  id: 'p1-sim-shelf-lists',
  conceptId: 'p1-shelf-lists',
  engine: 'shop-shelf',
  title: {
    en: 'ShopShelf: Lists, Slicing & Shift Costs',
    ta: 'ShopShelf: Lists, Slicing matrum Shift Costs',
  },
  subtitle: {
    en: 'Feel why append() is instant O(1) while insert(0) is slow O(N)',
    ta: 'append() yen instant-aa irukku, aana insert(0) yen ellathayum thallum nu paaru',
  },
  initialMode: 'watch',
  code: [
    'shelf = ["rice", "dal", "oil", "tea", "sugar"]',
    '# Positive index: shelf[0] -> "rice"',
    '# Negative index: shelf[-1] -> "sugar"',
    '# Slicing: shelf[1:4] -> ["dal", "oil", "tea"]',
    'shelf.append("salt")       # Fast: drop at end',
    'shelf.insert(0, "ghee")    # Slow: shifts all items right!',
  ].join('\n'),
  kadaiAnalogy: {
    en: 'Placing a new box at the open end of a shelf takes 1 step. Squeezing a box into slot 0 requires shifting every existing box down!',
    ta: 'Kadaisi la oru item vaikuradhu easy (1 step). Aana modhal slot-la vaikkanum-na, aduthu irukka ella items-ayum thalli vaikkanum!',
  },
  poke: {
    variations: [
      {
        id: 'append-op',
        label: {
          en: 'append("soap") [O(1)]',
          ta: 'append("soap") [O(1)]',
        },
        codeSnippet: 'shelf.append("soap")',
        explanation: {
          en: 'O(1) operation: placed directly at the end without moving any other item.',
          ta: 'O(1) operation: vera entha item-ayum nagathaama direct-aa kadaisila serkudhu.',
        },
      },
      {
        id: 'insert-op',
        label: {
          en: 'insert(0, "coffee") [O(N)]',
          ta: 'insert(0, "coffee") [O(N)]',
        },
        codeSnippet: 'shelf.insert(0, "coffee")',
        explanation: {
          en: 'O(N) operation: all N existing items must be shifted 1 position right!',
          ta: 'O(N) operation: irukura N items-ayum 1 slot right-la thalla vendiyirukku!',
        },
      },
    ],
  },
  evidenceLockerEntry: 'Analyzed list memory layout and algorithmic shift costs of array operations.',
};
