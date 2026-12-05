import type { ExplainerDef } from '../explainer-types';

export const memoryModelExplainer: ExplainerDef = {
  id: 'memory-model-explainer',
  sceneId: 'call-stack-heap',
  aliases: [
    'mutability-explainer',
    'list-operations-explainer',
    'big-o-explainer',
    'hashmap-explainer',
  ],
  title: {
    en: 'Python Memory Model: Name Tags vs Heap Objects',
    ta: 'Python Memory Model: Name Tags vs Heap Objects',
  },
  subtitle: {
    en: 'Variables are sticky references pointing to objects on the heap; mutating a shared list affects all aliases.',
    ta: 'Variables boxes illa, heap object-a point panra sticky labels thaan!',
  },
  kadaiContext: {
    en: 'Assigning `sale_shelf = main_shelf` points two labels at the SAME grocery shelf object unless copied.',
    ta: '`sale_shelf = main_shelf` sonna rendu perum orey shelf-a point pannuvaanga!',
  },
  codeSnippet: `main_shelf = ["rice", "dal"]
sale_shelf = main_shelf
sale_shelf.append("ghee")
print("main_shelf:", main_shelf)`,
  theaterTinkerCode: `import copy
main_shelf = [{"name": "rice", "price": 60}]
sale_shelf = copy.deepcopy(main_shelf)
sale_shelf[0]["price"] = 45
print("Main unchanged:", main_shelf[0]["price"])`,
  tryIt: {
    paramName: 'copy_mode',
    label: { en: 'Reference mode', ta: 'Reference murai' },
    defaultValue: 'alias',
    options: ['alias', 'deepcopy'],
  },
  frames: [
    {
      id: 'mem-1',
      scene: 'name-binding',
      title: { en: '1. Bind Name `main_shelf` to Heap List', ta: '1. `main_shelf` Label-a List-la Otturadhu' },
      caption: {
        en: 'Python allocates `[rice, dal]` on the heap (id 0x10A) and attaches sticky label `main_shelf`.',
        ta: 'Python heap-la `[rice, dal]` create panni `main_shelf` tag-a ottuthu.',
      },
      elements: [
        { id: 'n1', type: 'box', label: 'main_shelf', sublabel: 'name tag', x: 25, y: 38, width: 18, height: 15, status: 'active' },
        { id: 'obj1', type: 'table', label: 'list @ 0x10A', sublabel: '["rice", "dal"]', x: 72, y: 50, width: 28, height: 22, status: 'success' },
      ],
      connections: [
        { id: 'ref1', from: 'n1', to: 'obj1', label: 'points to', animated: true, pulseColor: 'cyan' },
      ],
      highlightCode: [1],
      whatChanged: { en: '1 object in heap, 1 name tag', ta: 'Heap-la 1 list object create aachu' },
    },
    {
      id: 'mem-2',
      scene: 'aliasing',
      title: { en: '2. Aliasing (`sale_shelf = main_shelf`)', ta: '2. Aliasing: Rendu Label Orey Object' },
      caption: {
        en: '`sale_shelf = main_shelf` copies ONLY the arrow, NOT the list. Mutating `sale_shelf` mutates `main_shelf` too!',
        ta: 'Assignment panna arrow mattum thaan copy aagum! `sale_shelf` mathina `main_shelf`-um maaridum.',
      },
      elements: [
        { id: 'n1', type: 'box', label: 'main_shelf', x: 25, y: 32, width: 18, height: 14, status: 'active' },
        { id: 'n2', type: 'box', label: 'sale_shelf', x: 25, y: 66, width: 18, height: 14, status: 'warning' },
        { id: 'obj1', type: 'table', label: 'list @ 0x10A', sublabel: '["rice", "dal", "ghee"]', x: 72, y: 50, width: 30, height: 24, status: 'warning', badge: 'SHARED' },
      ],
      connections: [
        { id: 'ref1', from: 'n1', to: 'obj1', label: '0x10A', pulseColor: 'cyan' },
        { id: 'ref2', from: 'n2', to: 'obj1', label: 'SAME 0x10A!', animated: true, pulseColor: 'amber' },
      ],
      highlightCode: [2, 3],
      whatChanged: { en: 'Alias shares object identity (`sale_shelf is main_shelf`)', ta: 'Rendu label-um orey memory address-a paakuthu' },
    },
  ],
};

export const callStackExplainer: ExplainerDef = {
  id: 'call-stack-explainer',
  sceneId: 'call-stack-heap',
  aliases: [
    'recursion-tree-explainer',
    'oop-explainer',
    'mro-explainer',
    'generator-explainer',
    'decorator-explainer',
    'context-manager-explainer',
    'import-system-explainer',
  ],
  title: {
    en: 'Call Stack Frames, LEGB Scope & Closures',
    ta: 'Call Stack Frames & LEGB Scope Flow',
  },
  subtitle: {
    en: 'Each function call pushes an isolated Local frame onto the call stack and pops when it returns.',
    ta: 'Ovvoru function call-um stack mela pudhu frame podum; return aanadhum pop aagum.',
  },
  kadaiContext: {
    en: '`calculate_bill()` calls `apply_gst()` without overwriting local `subtotal` variables between frames.',
    ta: '`calculate_bill()` `apply_gst()`-a call pannumbodhu ovvoru function-kum thani local scope irukkum.',
  },
  codeSnippet: `TAX_RATE = 0.05  # Global

def apply_gst(amount):
    return round(amount * (1 + TAX_RATE))

def calculate_bill(price):
    return apply_gst(price)

print(calculate_bill(200))`,
  frames: [
    {
      id: 'cs-1',
      scene: 'stack-push',
      title: { en: '1. Push `calculate_bill` Frame', ta: '1. `calculate_bill` Frame Stack-la Yethuradhu' },
      caption: {
        en: 'Python enters `calculate_bill(200)` with its own local `price = 200`, while `TAX_RATE = 0.05` lives in Global scope.',
        ta: '`calculate_bill(200)` local frame-la `price = 200`, Global scope-la `TAX_RATE = 0.05`.',
      },
      elements: [
        { id: 'g', type: 'box', label: 'Global (G)', sublabel: 'TAX_RATE=0.05', x: 25, y: 30, width: 22, height: 18, status: 'idle' },
        { id: 'f1', type: 'box', label: 'calculate_bill', sublabel: 'price=200', x: 70, y: 38, width: 24, height: 18, status: 'active' },
      ],
      connections: [
        { id: 'call1', from: 'g', to: 'f1', label: 'calls', animated: true, pulseColor: 'cyan' },
      ],
      highlightCode: [6, 9],
      whatChanged: { en: 'Frame calculate_bill pushed to stack', ta: 'calculate_bill stack frame create aachu' },
    },
    {
      id: 'cs-2',
      scene: 'stack-nested',
      title: { en: '2. Nested Call to `apply_gst` & LEGB Lookup', ta: '2. `apply_gst` Frame & LEGB Global Lookup' },
      caption: {
        en: '`apply_gst(200)` searches Local -> Enclosing -> Global -> Builtin (LEGB) to read `TAX_RATE = 0.05` cleanly.',
        ta: '`apply_gst` local-la illana Global-la `TAX_RATE` lookup panni `210` return pannum.',
      },
      elements: [
        { id: 'g', type: 'box', label: 'Global (G)', sublabel: 'TAX_RATE=0.05', x: 22, y: 30, width: 20, height: 18, status: 'success' },
        { id: 'f1', type: 'box', label: 'calculate_bill', sublabel: 'waiting...', x: 66, y: 30, width: 22, height: 16, status: 'idle' },
        { id: 'f2', type: 'box', label: 'apply_gst', sublabel: 'amount=200 -> 210', x: 66, y: 66, width: 24, height: 18, status: 'active', badge: 'TOP' },
      ],
      connections: [
        { id: 'c12', from: 'f1', to: 'f2', label: 'calls', animated: true, pulseColor: 'cyan' },
        { id: 'legb', from: 'f2', to: 'g', label: 'LEGB read', dotted: true, pulseColor: 'emerald' },
      ],
      highlightCode: [3, 4],
      whatChanged: { en: 'Resolved TAX_RATE via LEGB and returned 210', ta: 'LEGB valiya TAX_RATE eduthu 210 return panniyachu' },
    },
  ],
};

export const tracebackAnatomyExplainer: ExplainerDef = {
  id: 'traceback-anatomy',
  sceneId: 'traceback-anatomy',
  aliases: ['exception-flow-explainer'],
  title: {
    en: 'Calm Traceback Anatomy & Exception Unwinding',
    ta: 'Traceback Bottom-to-Top Padikaradhu',
  },
  subtitle: {
    en: 'Always read Python tracebacks bottom-up: the bottom line names the exact exception; lines above show the call chain.',
    ta: 'Python traceback-a eppovum KIZHA irundhu MELA padinga — exact error adhu thaan!',
  },
  kadaiContext: {
    en: 'Reading `KeyError` calmly locates missing SKUs in Kadai checkout in under 10 seconds.',
    ta: 'Calm-aa bottom line paatha checkout crash enga aachu nu 10 seconds-la therinjudum.',
  },
  codeSnippet: `def fetch_price(catalog, sku):
    return catalog[sku]  # Raises KeyError if missing

def checkout():
    try:
        return fetch_price({"rice": 60}, "saffron")
    except KeyError as err:
        return f"Missing SKU: {err}"`,
  frames: [
    {
      id: 'tb-1',
      scene: 'exception-raise',
      title: { en: '1. Exception Raised at Deepest Frame', ta: '1. Deepest Frame-la Exception Trigger' },
      caption: {
        en: '`fetch_price` fails looking up `"saffron"` and begins unwinding up the call stack toward `checkout()`.',
        ta: '`fetch_price`-la `"saffron"` illadha naala KeyError mela `checkout()`-ku propagate aaguthu.',
      },
      elements: [
        { id: 'caller', type: 'box', label: 'checkout()', sublabel: 'try/except guard', x: 28, y: 45, width: 24, height: 20, status: 'active' },
        { id: 'callee', type: 'box', label: 'fetch_price()', sublabel: "KeyError: 'saffron'", x: 72, y: 45, width: 24, height: 20, status: 'warning', badge: 'RAISED' },
      ],
      connections: [
        { id: 'unwind', from: 'callee', to: 'caller', label: 'unwinds to', animated: true, pulseColor: 'amber' },
      ],
      highlightCode: [2, 6],
      whatChanged: { en: 'Traceback records both frames before unwinding stops', ta: 'Traceback rendu frames-ayum capture pannum' },
    },
    {
      id: 'tb-2',
      scene: 'exception-caught',
      title: { en: '2. Intercepted Safely in `except KeyError`', ta: '2. `except KeyError`-la Safely Catch' },
      caption: {
        en: 'Always catch specific exceptions (`KeyError`, `ValueError`), never bare `except:`, so real bugs never hide.',
        ta: 'Specific exceptions mattum catch pannunga; bare `except:` real bugs-a maraichidum.',
      },
      elements: [
        { id: 'guard', type: 'box', label: 'except KeyError:', sublabel: 'graceful HTTP 404', x: 50, y: 48, width: 32, height: 22, status: 'success', badge: 'HANDLED' },
      ],
      connections: [],
      highlightCode: [7, 8],
      whatChanged: { en: 'Service recovers cleanly without crashing server', ta: 'Server crash aagama graceful message anuppiyachu' },
    },
  ],
};
