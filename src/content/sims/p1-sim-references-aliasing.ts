import type { PySimDef } from '../sim-types';

export const p1SimReferencesAliasing: PySimDef = {
  id: 'p1-sim-references-aliasing',
  conceptId: 'p1-variables-references',
  engine: 'code-visualizer',
  title: {
    en: 'Pointer Aliasing & Memory Identity',
    ta: 'Pointer Aliasing matrum Memory Identity (is vs ==)',
  },
  subtitle: {
    en: 'Understand how variables are sticky label tags pointing to heap objects',
    ta: 'Variables na values kedaiyadhu, memory address-ku otta vacha labels dhaan!',
  },
  initialMode: 'watch',
  code: [
    'kadai_shelf = ["rice", "dal"]',
    'restock_list = kadai_shelf',
    'backup_shelf = kadai_shelf.copy()',
    '',
    'restock_list.append("oil")',
    'print("Shelf:", kadai_shelf)',
    'print("Backup:", backup_shelf)',
    'print("Identity Check:", restock_list is kadai_shelf)',
  ].join('\n'),
  kadaiAnalogy: {
    en: 'Variables are sticky notes with names, not the cardboard boxes themselves. Two notes can point to the same box!',
    ta: 'Variable ngardhu box mela ottura label sticker maadhiri. Rendu sticker orey box-a kurikkalaam!',
  },
  predict: [
    {
      atStepOrLine: 5,
      question: {
        en: 'Did `backup_shelf` get modified when `restock_list.append("oil")` ran?',
        ta: '`restock_list.append("oil")` pannumbodhu `backup_shelf`-um change aagumaa?',
      },
      options: [
        {
          en: 'Yes, because all lists in Python are linked',
          ta: 'Aamaa, ella list-um link aagi irukkum',
        },
        {
          en: 'No, because .copy() created a brand new list at a new memory address',
          ta: 'Illa, .copy() oru pudhu memory address-la fresh list create panniduchu',
        },
      ],
      correctAnswer: 1,
      feedback: {
        en: 'Not yet! Notice that `kadai_shelf` and `restock_list` point to the same ID, but `backup_shelf` has its own distinct heap ID.',
        ta: 'Innum konjam dhaan! `kadai_shelf` matrum `restock_list` orey ID-la irukku, aana `backup_shelf`-ku thani heap ID irukku.',
      },
    },
  ],
  poke: {
    variations: [
      {
        id: 'aliasing',
        label: {
          en: 'b = a (Same Object)',
          ta: 'b = a (Orey Object)',
        },
        codeSnippet: [
          'a = ["rice"]',
          'b = a',
          'b.append("dal")',
          'print("a:", a)',
        ].join('\n'),
        explanation: {
          en: 'Both `a` and `b` reference the same heap block. Modifying `b` changes `a`!',
          ta: '`a` matrum `b` rendu labels-um orey heap block-a point pannudhu.',
        },
      },
      {
        id: 'shallow-copy',
        label: {
          en: 'b = a.copy() (Distinct Object)',
          ta: 'b = a.copy() (Thani Object)',
        },
        codeSnippet: [
          'a = ["rice"]',
          'b = a.copy()',
          'b.append("dal")',
          'print("a:", a)',
          'print("b:", b)',
        ].join('\n'),
        explanation: {
          en: '`b` points to a new clone. Changes to `b` do not touch `a`.',
          ta: '`b` oru pudhu copy-a point pannudhu. `b`-la maathinaal `a` maaradhu.',
        },
      },
    ],
  },
  breakIt: {
    buggyCode: [
      '# Fix the bug so customer modifying their view does not alter the master shelf',
      'master_shelf = ["soap", "shampoo"]',
      'customer_view = master_shelf',
      'customer_view.clear()',
    ].join('\n'),
    defectLine: 3,
    defectExplanation: {
      en: 'Line 3 assigns by reference without copying. Changing customer_view wipes master_shelf! Use `master_shelf.copy()` instead.',
      ta: 'Line 3-la copy pannaama direct reference kuduthutanga. `customer_view` clear aanaal `master_shelf`-um clear aayidum. `.copy()` use pannu.',
    },
    fixedCode: [
      'master_shelf = ["soap", "shampoo"]',
      'customer_view = master_shelf.copy()',
      'customer_view.clear()',
    ].join('\n'),
  },
  buildIt: {
    goal: {
      en: 'Create a cloned list such that `b == a` is True but `b is a` is False',
      ta: '`b == a` True aagavum, aana `b is a` False aagavum irukkura maadhiri code eludhu',
    },
    starterCode: [
      'a = [10, 20, 30]',
      '# Write code to create b as an independent clone of a',
      'b = a',
    ].join('\n'),
    targetStateCheck: 'b == a and b is not a',
    successMessage: {
      en: 'Mastered! You understand the difference between value equality (==) and identity (is).',
      ta: 'Super! Value equality (==) matrum identity (is) vidhiyaasam ippo unakku thelivaa purinjuruchu.',
    },
  },
  evidenceLockerEntry: 'Demonstrated mastery of Python object referencing, mutability aliasing, and shallow copies.',
};
