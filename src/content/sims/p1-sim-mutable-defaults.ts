import type { PySimDef } from '../sim-types';

export const p1SimMutableDefaults: PySimDef = {
  id: 'p1-sim-mutable-defaults',
  conceptId: 'p1-mutable-defaults',
  engine: 'code-visualizer',
  title: {
    en: 'The Mutable Default Cart Trap',
    ta: 'Share aagura Mutable Default Cart Trap',
  },
  subtitle: {
    en: 'Why cart=[] creates ONE shared cart across all customers',
    ta: 'Yen cart=[] ellarukum orey cart share aagi confuse pannudhu',
  },
  initialMode: 'watch',
  code: [
    'def add_to_cart(item, cart=[]):',
    '    cart.append(item)',
    '    return cart',
    '',
    'customer_a = add_to_cart("rice")',
    'customer_b = add_to_cart("dal")',
    'print("A:", customer_a)',
    'print("B:", customer_b)',
  ].join('\n'),
  kadaiAnalogy: {
    en: 'Like Kadai cashier handing every new customer the exact same physical basket without clearing the previous items!',
    ta: 'Kadai cashier ovvoru customer-kum munnaadi aalu vaangina basket-aye thirumbi thara maadhiri!',
  },
  predict: [
    {
      atStepOrLine: 6,
      question: {
        en: 'What will be printed when customer_b adds "dal"?',
        ta: 'customer_b "dal" add pannumbodhu enna print aagum?',
      },
      options: [
        {
          en: "A: ['rice']  B: ['dal']",
          ta: "A: ['rice']  B: ['dal'] (Thani thani cart)",
        },
        {
          en: "A: ['rice', 'dal']  B: ['rice', 'dal']",
          ta: "A: ['rice', 'dal']  B: ['rice', 'dal'] (Orey cart)",
        },
      ],
      correctAnswer: 1,
      feedback: {
        en: 'Not yet! In Python, default arguments are created ONCE when the function is defined, so both customers point to the exact same heap list!',
        ta: 'Innum konjam dhaan! Python-la default argument function define pannumbodhe create aagum. Rendu perum orey heap list ah point panraanga!',
      },
    },
  ],
  poke: {
    variations: [
      {
        id: 'buggy-default',
        label: {
          en: 'Buggy: cart=[]',
          ta: 'Buggy: cart=[]',
        },
        codeSnippet: [
          'def add_to_cart(item, cart=[]):',
          '    cart.append(item)',
          '    return cart',
          '',
          'customer_a = add_to_cart("rice")',
          'customer_b = add_to_cart("dal")',
        ].join('\n'),
        explanation: {
          en: 'Default list created once at function definition time. Shared across all calls!',
          ta: 'Function define aagumbodhe orey list create aagum. Ellarum adhaiye share panraanga!',
        },
      },
      {
        id: 'idiomatic-none',
        label: {
          en: 'Fix: cart=None',
          ta: 'Fix: cart=None',
        },
        codeSnippet: [
          'def add_to_cart(item, cart=None):',
          '    if cart is None:',
          '        cart = []',
          '    cart.append(item)',
          '    return cart',
          '',
          'customer_a = add_to_cart("rice")',
          'customer_b = add_to_cart("dal")',
        ].join('\n'),
        explanation: {
          en: 'Idiomatic fix: fresh list created inside the function for each customer who passes None.',
          ta: 'Sariyaana vazhi: None vantha ovvoru muraiyum pudhu list create pannudhu!',
        },
      },
    ],
  },
  breakIt: {
    buggyCode: [
      'def add_to_cart(item, cart=[]):',
      '    cart.append(item)',
      '    return cart',
    ].join('\n'),
    defectLine: 1,
    defectExplanation: {
      en: 'Line 1 uses a mutable default argument `cart=[]`. Use `cart=None` and initialize `cart = []` inside the function body.',
      ta: 'Line 1-la mutable default argument `cart=[]` irukku. `cart=None` nu maathi, ulla `cart = []` podanum.',
    },
    fixedCode: [
      'def add_to_cart(item, cart=None):',
      '    if cart is None:',
      '        cart = []',
      '    cart.append(item)',
      '    return cart',
    ].join('\n'),
  },
  buildIt: {
    goal: {
      en: 'Make customer_a and customer_b have independent carts',
      ta: 'customer_a matrum customer_b ku thani thani cart irukkura maadhiri code eludhu',
    },
    starterCode: [
      'def add_to_cart(item, cart=[]):',
      '    # TODO: Fix the mutable default trap so every customer gets a fresh cart',
      '    cart.append(item)',
      '    return cart',
      '',
      'a = add_to_cart("rice")',
      'b = add_to_cart("dal")',
    ].join('\n'),
    targetStateCheck: 'a != b and "dal" not in a and "rice" in a and "dal" in b',
    successMessage: {
      en: 'Mastered! Each customer now has their own isolated basket in Kadai.',
      ta: 'Super! Ippo ovvoru customer-kum thani basket kedachuruchu.',
    },
  },
  evidenceLockerEntry: 'Diagnosed and resolved Python mutable default argument trap in Kadai cart service.',
};
