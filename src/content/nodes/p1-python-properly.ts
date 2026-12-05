import type { ConceptNode } from '../types';
import { P1_CORE_DATA_NODES } from './p1-core-data';
import { P1_ADVANCED_NODES } from './p1-advanced-py';
import { P1_EXTENDED_NODES } from './p1-extended';
import { P1_MASTERY_DEEP_NODES } from './p1-mastery-deep';

const BASE_P1_NODES: Record<string, ConceptNode> = {
  'p1-variables-references': {
    id: 'p1-variables-references',
    phase: 'P1',
    track: 'campaign',
    title: {
      en: 'Python Memory: Variables are Sticky Name Tags, Not Boxes!',
      ta: 'Python Memory: Variables Name Tags thaan, Boxes illa!',
    },
    estimatedMinutes: 25,
    kadaiTieIn: 'In our Kadai shop, understand why assigning Kadai\'s inventory shelf to another variable does not duplicate stock—it just creates a second label pointing to the exact same shelf!',
    prerequisites: [],
    tags: ['variables', 'pointers', 'memory', 'id', 'aliasing', 'references'],
    playFirstHook: {
      engine: 'interactive-preview',
      prompt: {
        en: 'In school, we were told "x = 5 means x is a box holding 5". In Python, THAT IS A LIE! Variables are sticky name tags with arrows pointing to objects in computer memory.',
        ta: 'School-la "variable na oru box" nu solli thandhurupaanga. Aana Python-la variable box illa! Adhu memory-la irukura object mela ottura sticky label mattum thaan.',
      },
      initialSnippet: 'shelf_a = ["Apple", "Banana"]\nshelf_b = shelf_a\nshelf_b.append("Chai")\nprint(shelf_a)',
    },
    concept: {
      plain: {
        en: 'In Python, objects live in computer RAM (Heap Memory). Variables are simply name tags pointing to them.\n• Assignment (b = a) does NOT create a copy of data; it just creates a second arrow pointing to the same object!\n• id(x): Shows the exact GPS coordinates (memory address) where an object lives in RAM.\n• is: Checks if two variables point to the exact same physical memory house.',
        ta: 'Python-la objects computer RAM memory-la irukkum. Variables adhukku namma vaikkura name tags mattum thaan.\n• b = a nu sonna data double aagadhu, rendavathu arrow adhey object-a point pannum.\n• id(x): Adhu computer RAM-la endha address-la irukku nu GPS location kaattum.\n• is: Rendu variables-um ore veetai point pannudha nu check pannum.',
      },
      analogy: {
        en: 'Imagine the Kadai grocery shop has a wooden shelf holding Apples and Bananas.\n1. You write "Main Shelf" on a label and stick it on the shelf.\n2. Later, Priya writes "Snacks Shelf" and sticks it on the same wooden shelf.\n3. If Karthik adds Chai to the "Snacks Shelf", the "Main Shelf" ALSO has Chai! Because there is only ONE physical shelf!',
        ta: 'Kadai-la oru wooden shelf irukku.\n1. Neenga "Shelf 1" nu oru sticker otturinga.\n2. Priya adhey shelf mela "Shelf 2" nu innoru sticker otturaanga.\n3. Ipo Karthik vandhu "Shelf 2"-la Chai packet vecha, "Shelf 1"-layum Chai vandhudum! Yenna shelf onnu thaan!',
      },
      tanglishCard: {
        en: 'FULL FORMS & MEANINGS:\n• id(x) = Memory Identity (RAM Address of the object).\n• is = Identity Check (Do they point to the exact same address?).\n• == = Value Equality Check (Do they have identical content inside?).\n• Aliasing = Multiple variable names pointing to one shared object in memory.',
        ta: 'EASY MEMORY TERMS:\n• id(x) = Identity / RAM Address (computer memory address).\n• is = Identity Check (rendumey ore address-la irukkura ore object-a?).\n• == = Equality Check (rendukulla irukra value onna?).\n• Aliasing = Ore object-kku rendu moonu per vekkuradhu.',
      },
      cheatSheet: [
        { term: 'id()', fullForm: 'Object Identity', meaning: 'Returns the exact memory address (RAM location) of an object', badge: 'Built-in' },
        { term: 'is', fullForm: 'Identity Comparison', meaning: 'Checks if two variables point to the exact same object in RAM (id(a) == id(b))', badge: 'Keyword' },
        { term: '==', fullForm: 'Equality Comparison', meaning: 'Checks if two objects have equal contents, even if stored in separate memory', badge: 'Operator' },
        { term: 'Heap Memory', fullForm: 'Dynamic Memory Pool', meaning: 'The large area of RAM where Python stores all lists, dicts, and objects', badge: 'Concept' },
      ],
      tinkerSnippet: 'a = [10, 20]\nb = a\nprint("id(a):", id(a))\nprint("id(b):", id(b))\nprint("Same object?", a is b)',
    },
    predictOutput: {
      snippet: 'cart_1 = ["Soap"]\ncart_2 = cart_1\ncart_2.append("Oil")\nprint(len(cart_1))',
      question: {
        en: 'What will print(len(cart_1)) output?',
        ta: 'print(len(cart_1)) enna output tharum?',
      },
      options: [
        { en: '2, because cart_1 and cart_2 point to the exact same list in heap memory', ta: '2, edhukku na cart_1 and cart_2 rendumey ore heap list-a point pannudhu' },
        { en: '1, because cart_2 was an independent copy', ta: '1, cart_2 thani copy' },
        { en: 'Error: list modified while bound', ta: 'Error varum' },
      ],
      answer: 0,
      feedback: {
        en: 'Spot on! `cart_2 = cart_1` copies the pointer reference, not the underlying list contents.',
        ta: 'Semba! `cart_2 = cart_1` pointer-a mattum dhaan copy pannum, list-a copy pannadhu.',
      },
    },
    workedExample: {
      title: {
        en: 'Proving Identity with id() and is',
        ta: 'id() matrum is vechu identity prove panradhu',
      },
      code: '# 1. Create a heap object\nshelf_primary = ["Parle-G", "Boost"]\n# 2. Alias it with a second name\nshelf_secondary = shelf_primary\n# 3. Check if addresses match\nprint(id(shelf_primary) == id(shelf_secondary))\n# 4. Same check using Python "is" operator\nprint(shelf_primary is shelf_secondary)',
      steps: [
        {
          line: 2,
          explanation: {
            en: 'Allocates a list in heap memory and assigns shelf_primary to reference its address.',
            ta: 'Heap memory-la list allocate aagi shelf_primary adhoda address-a hold pannum.',
          },
        },
        {
          line: 4,
          explanation: {
            en: 'Assigns shelf_secondary to point to the exact same memory address (aliasing).',
            ta: 'shelf_secondary adhey address-a point pannum.',
          },
        },
        {
          line: 8,
          explanation: {
            en: 'The "is" keyword checks memory pointer identity directly.',
            ta: '"is" keyword direct-a pointer memory address match aagudha nu check pannum.',
          },
        },
      ],
    },
    parsons: {
      prompt: {
        en: 'Assemble the snippet to allocate a list, create an alias, mutate via alias, and verify mutation reflected in original.',
        ta: 'List create panni, alias panni, alias vazhiya modify panni, verify panra blocks-a assemble pannunga.',
      },
      scrambledBlocks: [
        { id: 'p1', code: 'stock = ["Rice", "Wheat"]' },
        { id: 'p2', code: 'view = stock' },
        { id: 'p3', code: 'view.append("Sugar")' },
        { id: 'p4', code: 'assert "Sugar" in stock' },
      ],
      canonicalOrder: ['p1', 'p2', 'p3', 'p4'],
    },
    gap: {
      prompt: {
        en: 'Fill in the operator to test pointer memory identity rather than value equality.',
        ta: 'Value match aagaama memory identity check panna operator fill pannunga.',
      },
      starterCode: 'shelf_a = [1, 2]\nshelf_b = shelf_a\nis_identical = shelf_a ___BLANK_1___ shelf_b',
      solutionCode: 'shelf_a = [1, 2]\nshelf_b = shelf_a\nis_identical = shelf_a is shelf_b',
      blanks: [
        { id: 'b1', placeholder: 'identity comparison operator', expected: 'is' },
      ],
    },
    freeCode: {
      starter: 'a = [1, 2]\nb = a\n# Check if id matches\nprint(a is b)',
      solution: 'a = [1, 2]\nb = a\nassert a is b',
      hints: [
        { en: 'Assignment b = a copies the memory address.', ta: 'b = a memory address-a copy pannum.' },
        { en: 'Use is to test if both refer to the identical object.', ta: 'is use panni rendu pointers-um same object-a point panranuanu test pannunga.' },
      ],
    },
    explainItBack: {
      prompt: {
        en: 'Explain in your own words the difference between variable assignment `b = a` and making a true copy.',
        ta: '`b = a` panradhukkum true copy edukkuradhukkum enna vithyasam nu unga words-la explain pannunga.',
      },
      rubricModelAnswer: {
        en: 'b = a creates an alias pointing to the existing memory address. Mutating b also mutates a. A true copy allocates fresh memory.',
        ta: 'b = a pointer alias create pannum. Oru variable-a mathina mathadhum maarum. True copy pudhu memory create pannum.',
      },
      keyPoints: [
        { en: 'b = a copies the pointer reference, creating an alias', ta: 'b = a pointer alias create pannum' },
        { en: 'Mutations to mutable aliased objects reflect across all names', ta: 'Mutable object modify aana ella reference-layum reflect aagum' },
      ],
    },
    masteryCheck: {
      passMark: 0.85,
      challenge: {
        prompt: {
          en: 'A caching layer stores a dictionary `cache["cart"] = cart`. A developer later modifies `cart["status"] = "paid"`. What happens in the cache?',
          ta: 'Cache-la cart reference store aagudhu. Developer cart["status"] = "paid" nu mathina cache-kku enna aagum?',
        },
        snippet: 'cache = {}\ncart = {"items": []}\ncache["cust_1"] = cart\ncart["status"] = "paid"\nprint(cache["cust_1"]["status"])',
        options: [
          { en: 'Prints "paid", because cache stored the pointer reference to the shared heap dictionary', ta: '"paid" nu print aagum, edhukku na cache pointer reference-a dhaan hold pannirundhadhu' },
          { en: 'Raises KeyError because cache made an immutable snapshot', ta: 'KeyError varum' },
          { en: 'Prints None because cart was never committed', ta: 'None varum' },
        ],
        answer: 0,
        explanation: {
          en: 'Python dicts are mutable heap objects. Storing a dict in another container stores the reference.',
          ta: 'Dicts mutable objects, pointer store aana shared modification nadakkum.',
        },
      },
      codeChallenge: {
        prompt: {
          en: 'Write `clone_shelf_safely(shelf: list[str], extra: str) -> tuple[list[str], list[str]]` returning `(original, copied_with_extra)` where `original` is NEVER mutated.',
          ta: 'Original list-a mutate pannaama pudhu copy-la item serthu `(original, cloned)` return pannunga.',
        },
        starter: 'def clone_shelf_safely(shelf: list[str], extra: str) -> tuple[list[str], list[str]]:\n    pass\n',
        solution: 'def clone_shelf_safely(shelf: list[str], extra: str) -> tuple[list[str], list[str]]:\n    cloned = shelf.copy()\n    cloned.append(extra)\n    return shelf, cloned\n',
        visibleTests: 'orig = ["rice"]\na, b = clone_shelf_safely(orig, "tea")\nassert a == ["rice"] and b == ["rice", "tea"] and a is not b',
        hiddenTests: 'assert clone_shelf_safely([], "dal") == ([], ["dal"])',
        astRules: { required: ['FunctionDef', 'Return'] },
      },
    },
    fsrsCard: {
      front: {
        en: 'What does "is" test in Python compared to "=="?',
        ta: 'Python-la "is" enna check pannum, "==" enna check pannum?',
      },
      back: {
        en: '"is" checks memory identity (id(a) == id(b)). "==" checks value equality.',
        ta: '"is" memory pointer address check pannum. "==" value equality check pannum.',
      },
    },
    notYet: {
      altExplanation: {
        en: 'Think of variables as sticky notes: you can stick two sticky notes on the same physical box.',
        ta: 'Sticky note maathiri: ore box mela rendu sticky notes otta mudiyum.',
      },
    },
  },

  'p1-mutable-defaults': {
    id: 'p1-mutable-defaults',
    phase: 'P1',
    track: 'campaign',
    title: {
      en: 'The Shared Shopping Bag Bug: Mutable Default Arguments',
      ta: 'Shared Bag Bug: Mutable Default Arguments',
    },
    estimatedMinutes: 20,
    kadaiTieIn: 'Fix Kadai checkout crisis where customers calling `add_to_cart()` end up sharing ONE single shopping bag in memory, accidentally paying for each other\'s groceries!',
    prerequisites: ['p1-variables-references'],
    tags: ['functions', 'gotcha', 'mutable-default', 'none-pattern', 'aliasing'],
    playFirstHook: {
      engine: 'interactive-preview',
      prompt: {
        en: 'Did you know `def add_to_cart(item, cart=[]):` does NOT create a new empty list on each call? Python creates the list ONCE when loading the file, causing all customers to share the SAME cart!',
        ta: '`def add_to_cart(item, cart=[]):` ezhudhina ovvoru muraiyum pudhu list create aagadhu! File load aagumbodhe OREY ORU list create aagi, ella customers-kum adhe cart share aagidum!',
      },
      initialSnippet: 'def add_to_cart(item, cart=[]):\n    cart.append(item)\n    return cart\n\nprint("Customer 1:", add_to_cart("Milk"))\nprint("Customer 2:", add_to_cart("Bread"))',
    },
    concept: {
      plain: {
        en: 'In Python, default arguments inside `def function(arg=[])` are created ONCE at file load time, not every time the function runs.\n• The Bug: If you modify that list, every subsequent call sees the changes from previous calls!\n• The Fix: Always use `cart=None` as the default, and create a fresh `[]` inside the function body.',
        ta: 'Python-la `def function(arg=[])` default arguments OREY ORU MURAI file read aagumbodhe create aagidum.\n• Bug: Oru customer adha mathina, adutha customer-kum adhe list thaan pogum!\n• Fix: Eppovume default-a `cart=None` nu vechu, function kulla `if cart is None: cart = []` nu fresh list create pannanum.',
      },
      analogy: {
        en: 'Imagine the Kadai cashier keeps one single plastic bag on the desk:\n1. Customer 1 buys Milk: Cashier drops it into the desk bag.\n2. Customer 2 buys Bread: Instead of opening a new bag, the cashier drops Bread into the SAME desk bag!\n3. Now Customer 2 is holding Customer 1\'s Milk and their Bread!',
        ta: 'Kadai counter-la cashier oru bag vechirukanga:\n1. Customer 1 Paal vaangararu: Cashier counter bag-la podraru.\n2. Customer 2 Bread vaangararu: Pudhu bag edukama adhey counter bag-la podraru!\n3. Ipo Customer 2 kayila Paal + Bread rendume irukku!',
      },
      tanglishCard: {
        en: 'FULL FORMS & MEANINGS:\n• Mutable = Changeable (lists, dicts, sets can be changed in place).\n• Immutable = Unchangeable (integers, strings, tuples cannot be changed in place).\n• Sentinel None Pattern = The golden industry rule to avoid shared memory bugs.',
        ta: 'EASY FUNCTION TERMS:\n• Mutable = Matha koodiyadhu (Lists, Dicts, Sets).\n• Immutable = Matha mudiyadhadhu (Numbers, Strings, Tuples).\n• Sentinel None Pattern = `arg=None` vechu function kulla pudhu list create panra best practice.',
      },
      cheatSheet: [
        { term: 'Mutable', fullForm: 'Modifiable Data Type', meaning: 'Objects whose memory content can be altered in-place (e.g. list.append())', badge: 'Concept' },
        { term: 'Immutable', fullForm: 'Unchangeable Data Type', meaning: 'Objects that cannot be modified after creation (int, str, tuple)', badge: 'Concept' },
        { term: 'None', fullForm: 'Python Sentinel Null Object', meaning: 'Represents the absence of a value; used safely as a default argument', badge: 'Keyword' },
        { term: 'Sentinel Pattern', fullForm: 'Safe Default Idiom', meaning: 'Using arg=None and initializing arg = [] inside the function', badge: 'Best Practice' },
      ],
      tinkerSnippet: 'def safe_cart(item, cart=None):\n    if cart is None:\n        cart = []\n    cart.append(item)\n    return cart\n\nprint("Customer 1:", safe_cart("Milk"))\nprint("Customer 2:", safe_cart("Bread"))',
    },
    predictOutput: {
      snippet: 'def register_item(name, tags=[]):\n    tags.append(name)\n    return len(tags)\n\nregister_item("Apple")\nregister_item("Banana")\nprint(register_item("Chai"))',
      question: {
        en: 'What will the 3rd invocation `print(register_item("Chai"))` output?',
        ta: '3rd invocation `print(register_item("Chai"))` enna output tharum?',
      },
      options: [
        { en: '3, because the shared `tags` list accumulated all previous items across calls', ta: '3, edhukku na shared list-la munnadi call panna items serndhu irukku' },
        { en: '1, because each function call creates a fresh empty list', ta: '1, ovvoru call-kum fresh list create aagum' },
        { en: 'Error: default parameter re-binding prohibited', ta: 'Error varum' },
      ],
      answer: 0,
      feedback: {
        en: 'Exactly! Because `tags=[]` was evaluated at definition time, all 3 calls mutated the identical list instance.',
        ta: 'Correct! Function define pannambodhey ore list create aagi ellarukkum share aaiduchu.',
      },
    },
    workedExample: {
      title: {
        en: 'Refactoring to the Sentinel None Pattern',
        ta: 'Sentinel None Pattern vazhiya bug fix panradhu',
      },
      code: '# BUGGY:\ndef create_order(customer_id, items=[]):\n    items.append("Receipt")\n    return {"cust": customer_id, "items": items}\n\n# PRODUCTION FIX:\ndef create_order_safe(customer_id, items=None):\n    if items is None:\n        items = []\n    items.append("Receipt")\n    return {"cust": customer_id, "items": items}',
      steps: [
        {
          line: 2,
          explanation: {
            en: 'items=[] creates one single list in memory that all customers will share.',
            ta: 'items=[] ore list create panni ella customer-kum share pannidum.',
          },
        },
        {
          line: 8,
          explanation: {
            en: 'None is an immutable singleton. Using it as default is completely safe.',
            ta: 'None immutable singleton, default-a use panna safe.',
          },
        },
        {
          line: 9,
          explanation: {
            en: 'Allocates a brand-new list specifically for this invocation on each call.',
            ta: 'Ovvoru call-kum thaniya pudhu list allocate aagum.',
          },
        },
      ],
    },
    parsons: {
      prompt: {
        en: 'Assemble the bug-free Kadai checkout cart function with the Sentinel None pattern.',
        ta: 'Sentinel None pattern vechu bug-free cart function-a arrange pannunga.',
      },
      scrambledBlocks: [
        { id: 'b1', code: 'def add_to_cart(product, cart=None):', defaultIndent: 0 },
        { id: 'b2', code: 'if cart is None:', defaultIndent: 1 },
        { id: 'b3', code: 'cart = []', defaultIndent: 2 },
        { id: 'b4', code: 'cart.append(product)', defaultIndent: 1 },
        { id: 'b5', code: 'return cart', defaultIndent: 1 },
      ],
      canonicalOrder: ['b1', 'b2', 'b3', 'b4', 'b5'],
      requiredIndents: { b1: 0, b2: 1, b3: 2, b4: 1, b5: 1 },
    },
    gap: {
      prompt: {
        en: 'Fill in the sentinel default value and condition.',
        ta: 'Sentinel default value fill pannunga.',
      },
      starterCode: 'def process_queue(queue=___BLANK_1___):\n    if queue is None:\n        queue = []',
      solutionCode: 'def process_queue(queue=None):\n    if queue is None:\n        queue = []',
      blanks: [
        { id: 'b1', placeholder: 'immutable default sentinel', expected: 'None' },
      ],
    },
    freeCode: {
      starter: 'def log_event(event, logs=[]):\n    logs.append(event)\n    return logs',
      solution: 'def log_event(event, logs=None):\n    if logs is None:\n        logs = []\n    logs.append(event)\n    return logs',
      hints: [
        { en: 'Never use mutable [] as default argument.', ta: 'Eppovume default-a [] use pannakoodadhu.' },
        { en: 'Use logs=None and initialize logs = [] inside.', ta: 'logs=None vechu ulla logs = [] pannanum.' },
      ],
    },
    explainItBack: {
      prompt: {
        en: 'Why does Python evaluate default arguments at function definition time rather than at invocation time?',
        ta: 'Python edhukku default arguments-a function define aagumbodhe evaluate pannudhu, call panra nerathula pannala?',
      },
      rubricModelAnswer: {
        en: 'Evaluating defaults at definition time prevents re-evaluating expressions on every call, optimizing invocation speed. Use None to get lazy initialization.',
        ta: 'Performance speed-kaga import/def time-la evaluate aagudhu. Dynamic allocation thevai na None pattern use pannanum.',
      },
      keyPoints: [
        { en: 'Execution performance: defaults are compiled once into function.__defaults__', ta: 'Defaults function.__defaults__-la once bind aagum' },
        { en: 'The None idiom provides explicit, safe per-call instantiation', ta: 'None sentinel idiom safe instantiation tharum' },
      ],
    },
    masteryCheck: {
      passMark: 0.85,
      challenge: {
        prompt: {
          en: 'A FastAPI endpoint is written as `def get_items(filter_dict: dict = {}):`. Under 20 concurrent requests, users see other users\' search filters. Why?',
          ta: 'FastAPI route-la `filter_dict: dict = {}` nu potrukaanga. Users-kku oruthar filters innorutharukku theriyudhu. Edhanala?',
        },
        snippet: 'def search_api(filters={}):\n    filters["timestamp"] = time.time()\n    return filters',
        options: [
          { en: 'The default dict was instantiated once at module import, sharing state across all incoming HTTP requests', ta: 'Default dict import time-la create aagi ella HTTP requests-kum share aaiduchu' },
          { en: 'FastAPI has an internal concurrency bug', ta: 'FastAPI bug' },
          { en: 'The browser connection was hijacked', ta: 'Browser issue' },
        ],
        answer: 0,
        explanation: {
          en: 'All worker threads running the route share the identical default dictionary object.',
          ta: 'Shared default dict-ala state leak aagudhu.',
        },
      },
      codeChallenge: {
        prompt: {
          en: 'Fix `add_to_order(item: str, cart=None) -> list[str]` so successive calls never leak previous items.',
          ta: 'Mutable default bug illama `add_to_order` function repair pannunga.',
        },
        starter: 'def add_to_order(item: str, cart=[]):\n    cart.append(item)\n    return cart\n',
        solution: 'def add_to_order(item: str, cart=None) -> list[str]:\n    if cart is None:\n        cart = []\n    cart.append(item)\n    return cart\n',
        visibleTests: 'assert add_to_order("rice") == ["rice"]\nassert add_to_order("dal") == ["dal"]',
        hiddenTests: 'existing = ["oil"]\nassert add_to_order("tea", existing) == ["oil", "tea"]',
        astRules: { required: ['FunctionDef', 'If'] },
      },
    },
    fsrsCard: {
      front: {
        en: 'How do you fix a mutable default argument in Python backend code?',
        ta: 'Python-la mutable default argument-a eppadi fix pannanum?',
      },
      back: {
        en: 'Use None as default in the signature, and initialize with "if arg is None: arg = []" in the body.',
        ta: 'Default None vechu, function body-kulla "if arg is None: arg = []" podanum.',
      },
    },
    notYet: {
      altExplanation: {
        en: 'Think of default arguments as a shared clipboard in the office: if anyone writes on it, everyone sees the scribbles.',
        ta: 'Office common clipboard maathiri: oruthar ezhudhina ellarukum theriyum. Thani thani paper use pannanum (None pattern).',
      },
    },
  },

  'p1-dicts-sets': {
    id: 'p1-dicts-sets',
    phase: 'P1',
    track: 'campaign',
    title: {
      en: 'Fast Lookups: Dictionaries, Sets & O(1) Speed',
      ta: 'Instant Lookups: Dicts, Sets & O(1) Speed',
    },
    estimatedMinutes: 30,
    kadaiTieIn: 'In our Kadai shop, if we have 100,000 items on a list, finding the price of Chai requires checking all 100,000 items one by one! Dictionaries jump directly to Chai in 0 milliseconds using Hash Keys.',
    prerequisites: ['p1-variables-references'],
    tags: ['dict', 'set', 'hash', 'hashmap', 'bucket', 'collision', 'big-o'],
    playFirstHook: {
      engine: 'interactive-preview',
      prompt: {
        en: 'Would you rather search 10,000 products one-by-one in a paper notebook, or type the barcode into a computer for an instant answer? Dictionaries and Sets are Python\'s instant barcode scanner!',
        ta: '10,000 items-a oru notebook-la pakkam pakkama theduveengala, illa barcode scan panni 1 second-la price paapeengala? Dictionary thaan Python-oda barcode scanner!',
      },
      initialSnippet: 'prices = {"Apple": 100, "Banana": 40, "Chai": 15}\n# O(1) Instant Lookup\nprint("Price of Chai:", prices["Chai"])',
    },
    concept: {
      plain: {
        en: 'A Dictionary (dict) stores Key-Value pairs (e.g. {"Milk": 30}).\n• Hash Function: Python converts your key (e.g. "Milk") into a unique math number that tells it the exact memory drawer to open.\n• O(1) Time: Finding an item takes the exact same split-second whether you have 10 items or 10,000,000 items!\n• Sets: Like a dictionary without values; used to filter out duplicate items instantly.',
        ta: 'Dictionary na Key-Value pairs (udharanam: {"Milk": 30}).\n• Hash Function: "Milk" nu sonna adha oru math number-a mathi direct memory drawer-a thirakkum.\n• O(1) Time: 10 items irundhaalum sari, 1 crore items irundhaalum sari, orey fraction of a second-la answer kedaikkum!\n• Set: Values illadha dictionary maadhiri; duplicate items-a instant-a remove panna use aagum.',
      },
      analogy: {
        en: 'Imagine the Kadai grocery shop:\n1. A List is like keeping customer orders in a long pile of receipts: to find Priya\'s receipt, you must flip through every receipt from top to bottom (slow!).\n2. A Dict is like giving Priya a specific locker key: you walk directly to locker #15 and open it instantly.',
        ta: 'Kadai receipts pile vs Locker:\n1. List na receipt bundle maadhiri: Priya bill thedanum na mela irundhu ovvoru bill-a thiruppi paakanum (late aagum!).\n2. Dict na locker key maadhiri: direct-a locker 15-ku poi 1 second-la eduthudalaam.',
      },
      tanglishCard: {
        en: 'FULL FORMS & MEANINGS:\n• dict = Dictionary (Key-Value map).\n• set = Unique Collection (stores unique items, no duplicates allowed).\n• O(1) = "Big-O of 1" (instant time; doesn\'t slow down as data grows).\n• O(N) = "Big-O of N" (linear scan; checking N items one by one).',
        ta: 'EASY HASH TERMS:\n• dict = Dictionary (Key-Value jodi).\n• set = Set (Duplicates illadha unique items kootam).\n• O(1) = Instant time (items koodinaalum speed koraayadhu).\n• O(N) = Linear search (line-a ovvonna theduradhu).',
      },
      cheatSheet: [
        { term: 'dict', fullForm: 'Dictionary (Hash Map)', meaning: 'Key-Value store providing instantaneous O(1) lookups by key', badge: 'Data Structure' },
        { term: 'set', fullForm: 'Unique Hash Set', meaning: 'Unordered collection of unique elements with zero duplicates', badge: 'Data Structure' },
        { term: 'O(1)', fullForm: 'Constant Time Complexity', meaning: 'Operation takes the same instant duration regardless of data size', badge: 'Big-O' },
        { term: 'O(N)', fullForm: 'Linear Time Complexity', meaning: 'Time grows directly in proportion to the number of items N', badge: 'Big-O' },
      ],
      tinkerSnippet: 'd = {}\nd["order_1"] = 500\nprint("Hash:", hash("order_1"))\nprint("Lookup:", d["order_1"])',
    },
    predictOutput: {
      snippet: 'bad_dict = {}\nbad_dict[[1, 2]] = "Error?"',
      question: {
        en: 'What error will Python raise on the second line?',
        ta: 'Second line-la Python enna error raise pannum?',
      },
      options: [
        { en: 'TypeError: unhashable type: \'list\'', ta: 'TypeError: unhashable type: \'list\'' },
        { en: 'KeyError: [1, 2] not initialized', ta: 'KeyError' },
        { en: 'ValueError: list cannot be hashed without salt', ta: 'ValueError' },
      ],
      answer: 0,
      feedback: {
        en: 'Spot on! Because lists are mutable, their contents can change, which would corrupt the hash bucket location. Python forbids unhashable types as keys.',
        ta: 'Correct! Lists mutable, adhala hash calculate panna mudiyadhu. TypeError: unhashable type: \'list\' varum.',
      },
    },
    workedExample: {
      title: {
        en: 'Using Sets for O(1) Fast Deduplication',
        ta: 'Sets vechu O(1) deduplication panradhu',
      },
      code: '# Kadai raw order stream with duplicate items\nraw_items = ["Milk", "Bread", "Milk", "Butter", "Bread"]\n# Convert to set for O(1) deduplication\nunique_items = set(raw_items)\n# Fast O(1) membership check\nprint("Has Milk?", "Milk" in unique_items)',
      steps: [
        {
          line: 2,
          explanation: {
            en: 'Raw incoming order stream containing duplicate records.',
            ta: 'Duplicates irukura raw items list.',
          },
        },
        {
          line: 4,
          explanation: {
            en: 'Set construction filters duplicates in O(N) total time.',
            ta: 'Set construction duplicate items ellathayum filter pannidum.',
          },
        },
        {
          line: 6,
          explanation: {
            en: 'In operator on a set runs in O(1) time versus O(N) on a list.',
            ta: 'Set-la "in" check O(1) speed-la nadakkum, list-la O(N) aagum.',
          },
        },
      ],
    },
    parsons: {
      prompt: {
        en: 'Build an inventory price index and retrieve the total price of an order in O(1) per item.',
        ta: 'Price map construct panni order total compute panra steps-a order pannunga.',
      },
      scrambledBlocks: [
        { id: 'h1', code: 'price_map = {"soap": 30, "brush": 20}' },
        { id: 'h2', code: 'order = ["soap", "brush", "soap"]' },
        { id: 'h3', code: 'total = sum(price_map[item] for item in order)' },
        { id: 'h4', code: 'assert total == 80' },
      ],
      canonicalOrder: ['h1', 'h2', 'h3', 'h4'],
    },
    gap: {
      prompt: {
        en: 'Fill in the method to safely retrieve a key from a dictionary with a fallback default value.',
        ta: 'Key illana crash aagama default value thara dict method fill pannunga.',
      },
      starterCode: 'catalog = {"soap": 30}\nprice = catalog.___BLANK_1___("shampoo", 0)',
      solutionCode: 'catalog = {"soap": 30}\nprice = catalog.get("shampoo", 0)',
      blanks: [
        { id: 'b1', placeholder: 'safe dictionary getter method', expected: 'get' },
      ],
    },
    freeCode: {
      starter: 'items = ["a", "b", "a"]\n# Deduplicate using set\nprint(items)',
      solution: 'items = ["a", "b", "a"]\nunique = list(set(items))\nprint(unique)',
      hints: [
        { en: 'Wrap the list with set() to remove duplicates.', ta: 'set() use panna duplicates automatic-a filter aagum.' },
        { en: 'Convert back to list() if an ordered list is required.', ta: 'list() panni thirumba list-a maathalaam.' },
      ],
    },
    explainItBack: {
      prompt: {
        en: 'Why is `item in my_set` O(1) average time complexity, while `item in my_list` is O(N)?',
        ta: 'Set-la theduna edhukku O(1), List-la theduna edhukku O(N)?',
      },
      rubricModelAnswer: {
        en: 'Sets compute hash(item) to jump directly to the target memory bucket index in O(1) time. Lists must scan through elements sequentially one by one in O(N) time.',
        ta: 'Set hash compute panni direct bucket address-kku pogum (O(1)). List sequential-a ovvoru item-a thedum (O(N)).',
      },
      keyPoints: [
        { en: 'Hash calculation yields direct bucket memory offset in O(1)', ta: 'Hash direct bucket memory offset compute pannum' },
        { en: 'Lists require linear scanning through all N elements', ta: 'List linear scan O(N) pannanum' },
      ],
    },
    masteryCheck: {
      passMark: 0.85,
      challenge: {
        prompt: {
          en: 'A service checks 100,000 customer IDs against a list of 50,000 banned IDs. It runs in 4 seconds. Converting banned IDs to a set drops execution time to 4 milliseconds. Why?',
          ta: '100,000 IDs list check panna 4 seconds, set-a maathina 4 milliseconds aaidudhu. Edhanala?',
        },
        snippet: '# List version: O(M * N)\n# Set version:  O(M * 1)\nassert 4 < 4000',
        options: [
          { en: 'Sets perform O(1) hash bucket indexing instead of O(N) sequential linear traversal', ta: 'Sets O(1) hash indexing pannum, list maathiri linear scan pannadhu' },
          { en: 'Sets use faster CPU hardware acceleration', ta: 'CPU acceleration' },
          { en: 'Sets compress the data in RAM', ta: 'RAM compression' },
        ],
        answer: 0,
        explanation: {
          en: '100,000 * 50,000 is 5 billion comparisons. With a set, it is 100,000 instant O(1) hash lookups.',
          ta: 'Set lookup O(1) instant speed tharum.',
        },
      },
      codeChallenge: {
        prompt: {
          en: 'Implement `find_common_skus(store_a: list[str], store_b: list[str]) -> list[str]` using a `set` in O(N) time returning sorted intersection.',
          ta: 'Rendu stores-layum irukra common SKUs-a `set` use panni O(N)-la sorted-aa return pannunga.',
        },
        starter: 'def find_common_skus(store_a: list[str], store_b: list[str]) -> list[str]:\n    pass\n',
        solution: 'def find_common_skus(store_a: list[str], store_b: list[str]) -> list[str]:\n    return sorted(set(store_a) & set(store_b))\n',
        visibleTests: 'assert find_common_skus(["tea", "rice", "tea"], ["oil", "rice"]) == ["rice"]',
        hiddenTests: 'assert find_common_skus(["a"], ["b"]) == []',
        astRules: { required: ['FunctionDef', 'Call:set'] },
      },
    },
    fsrsCard: {
      front: {
        en: 'What is the average time complexity of dict lookup and set membership check in Python?',
        ta: 'Python dict lookup and set check average time complexity enna?',
      },
      back: {
        en: 'O(1) constant time, powered by internal hash tables and bucket arrays.',
        ta: 'O(1) constant time instant speed.',
      },
    },
    notYet: {
      altExplanation: {
        en: 'Think of looking up a word in an alphabetical dictionary (O(log N) or O(1) index) versus reading every page of a book from start to finish (O(N)).',
        ta: 'Dictionary index paathu direct page-kku pora maadhiri: full book-ayum modhal-la irundhu padika thevai illa.',
      },
    },
  },
};

export const P1_NODES: Record<string, ConceptNode> = {
  ...BASE_P1_NODES,
  ...P1_CORE_DATA_NODES,
  ...P1_ADVANCED_NODES,
  ...P1_EXTENDED_NODES,
  ...P1_MASTERY_DEEP_NODES,
};
