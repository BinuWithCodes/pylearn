import type { ConceptNode } from '../types';
import { buildAuthoredNode } from './node-builder';

const specs: ConceptNode[] = [
  buildAuthoredNode({
    id: 'p1-project-expense-tracker',
    phase: 'P1',
    title: [
      '💸 Mini Project: Expense Tracker CLI (Lists, Dicts, Functions & Files)',
      '💸 Mini Project: Expense Tracker CLI (Variables, Lists, Dicts & File I/O)',
    ],
    minutes: 35,
    kadaiTieIn:
      'Build Priya\'s store petty-cash Expense Tracker managing categorized entries, exact Decimal totals, and JSON file persistence.',
    prerequisites: ['p1-json-filesystem', 'p1-datetime-decimal'],
    tags: ['mini-project', 'expense-tracker', 'lists', 'dicts', 'functions', 'file-handling'],
    hookPrompt: [
      'Mini Project Walkthrough: Store each expense dict inside a list, aggregate spending per category with pure functions, and save/reload safely to JSON!',
      'Expense records-a list of dicts-aa store panni category-wise totals calc panni JSON file-la save/reload panradha try pannunga!',
    ],
    hookSnippet:
      'from decimal import Decimal\nexpenses = [{"item": "Milk", "cat": "stock", "amt": "120.50"}]\ntotal = sum(Decimal(e["amt"]) for e in expenses)\nprint("Spent:", total)',
    plain: [
      'Project Explanation — Why Expense Tracker? Because it ties together the 5 core building blocks of Python scripts cleanly: (1) validated variables & Decimal strings for money, (2) a `list` storing transaction records, (3) `dict` entries & category summary maps, (4) single-purpose helper functions (`add_expense`, `summarize_by_category`), and (5) persistent `json.dump`/`json.load` file handling with UTF-8.',
      'Expense Tracker project explanation: Variables + `Decimal` (kaasu mistake illaama), Lists (records), Dicts (category summary), Functions (clean logic), matrum `with open` JSON file handling — ella basics-um ore real app-la practice pannalam!',
    ],
    analogy: [
      'Like a shopkeeper\'s ledger notebook: each row is a dict (`date`, `category`, `amount`), pages form a list, and closing the book (`json.dump`) saves everything safely overnight.',
      'Kadai notebook maadhiri: ovvoru entry oru dict row, ella rows serndhu list, night JSON file-la save panna next morning data ready!',
    ],
    tanglish: [
      'Always store monetary values in JSON as strings (`"45.50"`) and add them with `Decimal` — `float` sums lose cents over time!',
      'File read pannumbodhu file illana crash aagama `if not Path(p).exists(): return []` guard podunga!',
    ],
    predict: {
      snippet:
        'rows = [{"cat": "tea", "amt": "15.50"}, {"cat": "tea", "amt": "14.50"}, {"cat": "ice", "amt": "20.00"}]\nsums = {}\nfor r in rows: sums[r["cat"]] = sums.get(r["cat"], 0.0) + float(r["amt"])\nprint(sums["tea"])',
      question: ['What value sums for category `"tea"`?', 'Category `"tea"` total ethana varum?'],
      options: [
        ['30.0', '30.0'],
        ['15.5', '15.5'],
      ],
      answer: 0,
      feedback: [
        '`dict.get(cat, 0)` avoids KeyError on the first entry for each category — and in production use `Decimal("0")`!',
        '`dict.get(cat, 0)` first time KeyError thadukkum — production code-la `Decimal("0.00")` podunga!',
      ],
    },
    worked: {
      title: ['Expense Tracker Core Functions + JSON Persistence', 'Expense Tracker Ledger Engine'],
      code:
        'import json\nfrom decimal import Decimal\nfrom pathlib import Path\n\ndef add_expense(ledger: list[dict], item: str, cat: str, amount_str: str) -> None:\n    amt = Decimal(amount_str)\n    if amt <= 0:\n        raise ValueError("Expense must be positive")\n    ledger.append({"item": item, "cat": cat, "amt": f"{amt:.2f}"})\n\ndef summarize(ledger: list[dict]) -> dict[str, str]:\n    totals: dict[str, Decimal] = {}\n    for row in ledger:\n        totals[row["cat"]] = totals.get(row["cat"], Decimal("0.00")) + Decimal(row["amt"])\n    return {k: f"{v:.2f}" for k, v in totals.items()}',
      steps: [
        {
          line: 8,
          text: [
            'Validate amount > 0 with `Decimal` and store fixed `"0.00"` formatted strings cleanly in JSON.',
            'Positive check panni fixed `"0.00"` string-aa store panna JSON-la precision miss aagadhu.',
          ],
        },
      ],
    },
    parsonsPrompt: ['Order the Expense Tracker add + save workflow cleanly.', 'Expense Tracker add & JSON save order pannunga.'],
    parsonsLines: [
      'import json',
      'def save_expenses(path: str, ledger: list[dict]) -> None:',
      '    with open(path, "w", encoding="utf-8") as f:',
      '        json.dump(ledger, f, indent=2)',
    ],
    gap: {
      prompt: ['Aggregate category spend safely using `Decimal("0.00")` fallback.', 'Category total `Decimal` accumulation fill pannunga.'],
      starterCode: 'totals[cat] = totals.___BLANK_1___(cat, Decimal("0.00")) + ___BLANK_2___(row["amt"])',
      solutionCode: 'totals[cat] = totals.get(cat, Decimal("0.00")) + Decimal(row["amt"])',
      blanks: [
        { id: 'b1', placeholder: 'safe lookup', expected: 'get' },
        { id: 'b2', placeholder: 'exact type', expected: 'Decimal' },
      ],
    },
    freeCode: {
      starter:
        'from decimal import Decimal\n\ndef category_totals(expenses: list[dict]) -> dict[str, str]:\n    # Each expense has {"cat": str, "amt": str}; return {cat: "0.00"} formatted totals\n    pass\n',
      solution:
        'from decimal import Decimal\n\ndef category_totals(expenses: list[dict]) -> dict[str, str]:\n    acc: dict[str, Decimal] = {}\n    for e in expenses:\n        c = e["cat"]\n        acc[c] = acc.get(c, Decimal("0.00")) + Decimal(e["amt"])\n    return {k: f"{v:.2f}" for k, v in acc.items()}\n',
      hints: [
        ['Accumulate per-category sums in a `dict[str, Decimal]` initialized with `Decimal("0.00")`.', '`dict[str, Decimal]` accumulator vechikkonga.'],
        ['Add `Decimal(e["amt"])` on every item in `expenses`.', '`Decimal(e["amt"])` add pannunga.'],
        ['Convert final values back using `f"{v:.2f}"`.', 'Last-aa `f"{v:.2f}"` string dict return pannunga.'],
      ],
      visibleTests:
        'assert category_totals([{"cat": "food", "amt": "10.10"}, {"cat": "food", "amt": "0.20"}]) == {"food": "10.30"}',
    },
    explain: {
      prompt: ['Why does this Expense Tracker store expenses in JSON as string amounts + parse with `Decimal` rather than `float`?', 'Expense Tracker-la `float`-ku badhila string + `Decimal` yen use panrom?'],
      answer: ['Binary floats accumulate tiny rounding drifts (`0.1 + 0.2 = 0.30000000000000004`), whereas string-backed `Decimal` preserves exact paise totals on save and reload.', '`float` rounding drift tharum; string-backed `Decimal` save & reload-la exact paise balance preserve pannum.'],
      keyPoints: [['Exact base-10 money math', 'Safe UTF-8 JSON persistence']],
    },
    mcq: {
      prompt: ['What happens if `load_expenses(path)` tries `open(path)` before any expenses have been saved yet?', 'First time file create aagadha munnadi `open(path, "r")` panna enna aagum?'],
      snippet: 'with open("missing_expenses.json", "r") as f: ...',
      options: [
        ['Raises FileNotFoundError unless checked (`Path(path).exists()`) first', '`FileNotFoundError` varum — file illana `[]` return pannanum'],
        ['Automatically creates an empty JSON list', 'Auto empty list tharum'],
      ],
      answer: 0,
      explanation: ['Guard reads with `if not Path(path).exists(): return []` so first boot starts cleanly!', '`if not Path(path).exists(): return []` guard first launch crash thadukkum!'],
    },
    codeChallenge: {
      prompt: [
        'Complete the Expense Tracker class `ExpenseLedger(filepath: str)` with `add(title: str, category: str, amount: str)` (reject `Decimal(amount) <= 0` with `ValueError`), `save()` writing JSON UTF-8 cleanly, `load()` returning `[]` if missing else JSON list, and `summary() -> dict[str, str]` returning sorted `{category: "0.00"}`.',
        'Full `ExpenseLedger` mini-project (`add`, `save`, `load`, `summary`) ezhudhunga.',
      ],
      starter:
        'import json\nfrom decimal import Decimal\nfrom pathlib import Path\n\nclass ExpenseLedger:\n    def __init__(self, filepath: str):\n        pass\n',
      solution:
        'import json\nfrom decimal import Decimal\nfrom pathlib import Path\n\nclass ExpenseLedger:\n    def __init__(self, filepath: str):\n        self.path = Path(filepath)\n        self.items: list[dict] = self.load()\n\n    def add(self, title: str, category: str, amount: str) -> None:\n        val = Decimal(amount)\n        if val <= 0:\n            raise ValueError("Amount must be positive")\n        self.items.append({"title": title, "category": category, "amount": f"{val:.2f}"})\n\n    def save(self) -> None:\n        with open(self.path, "w", encoding="utf-8") as f:\n            json.dump(self.items, f)\n\n    def load(self) -> list[dict]:\n        if not self.path.exists():\n            return []\n        with open(self.path, "r", encoding="utf-8") as f:\n            return json.load(f)\n\n    def summary(self) -> dict[str, str]:\n        totals: dict[str, Decimal] = {}\n        for item in self.items:\n            cat = item["category"]\n            totals[cat] = totals.get(cat, Decimal("0.00")) + Decimal(item["amount"])\n        return {k: f"{totals[k]:.2f}" for k in sorted(totals)}\n',
      visibleTests:
        'import tempfile, os\nwith tempfile.TemporaryDirectory() as td:\n    fp = os.path.join(td, "exp.json")\n    ed = ExpenseLedger(fp)\n    ed.add("Tea", "staff", "45.10"); ed.add("Coffee", "staff", "54.90"); ed.save()\n    ed2 = ExpenseLedger(fp)\n    assert ed2.summary() == {"staff": "100.00"}',
      hiddenTests:
        'import tempfile, os\nwith tempfile.TemporaryDirectory() as td:\n    ed3 = ExpenseLedger(os.path.join(td, "empty.json"))\n    try:\n        ed3.add("Bad", "x", "-5")\n        assert False\n    except ValueError:\n        pass',
      astRules: { required: ['ClassDef', 'FunctionDef', 'Import:json', 'ImportFrom:decimal', 'With'] },
    },
    fsrs: {
      front: ['What 5 Python concepts work together in the Expense Tracker CLI?', 'Expense Tracker CLI-la practice aagura 5 core Python concepts enna?'],
      back: ['Variables (`Decimal`), Lists (records), Dicts (category summaries), Functions (modular actions), and `with open`/`json` file handling.', 'Variables (`Decimal`), Lists, Dicts, Functions, `json`/`with open` file persistence.'],
    },
    notYet: [
      'In `ExpenseLedger`, check `self.path.exists()` inside `load()`, reject `Decimal(amount) <= 0` in `add()`, use `with open(...)` in `save()`/`load()`, and sum using `Decimal` in `summary()`!',
      '`load()` existence check, `Decimal <= 0` guard, `with open` JSON persistence check pannunga!',
    ],
  }),

  buildAuthoredNode({
    id: 'p1-data-model-dunders',
    phase: 'P1',
    title: ['Python Data Model: Dunder Protocols & Operator Overloading', 'Data Model — __repr__, __eq__, __hash__, __getitem__ & __call__'],
    minutes: 30,
    kadaiTieIn: 'Make Kadai Money & LedgerSlice classes support `+`, `==`, hashing, `len()`, slicing, and `__call__`.',
    prerequisites: ['p1-composition-inheritance'],
    tags: ['data-model', 'dunder-methods', 'getitem', 'hash', 'getattr', 'oop'],
    hookPrompt: ['See why `len(cart)` calls `cart.__len__()` and `cart[1:3]` passes a `slice(1, 3)` object into `__getitem__`!', '`len()`, `[]` slicing, `+` operator pinnaadi Python dunder protocols epdi work aagudhu nu paaru!'],
    hookSnippet: 'class SliceSpy:\n    def __getitem__(self, idx): return repr(idx)\nprint(SliceSpy()[1:4])',
    explainerId: 'oop-explainer',
    plain: [
      'Python syntax hooks straight into dunder methods: `__repr__` (unambiguous debug view) vs `__str__` (display); `__eq__` + `__hash__` contract (`a == b` MUST imply `hash(a) == hash(b)`); `__add__`/`__radd__` returning `NotImplemented` for unknown types; `__getitem__` handling both `int` and `slice`; `__call__` making objects callable; `__getattr__` (fallback only) vs `__getattribute__` (all lookups).',
      'Python built-in syntax ellame dunder methods call pannum! `__eq__` ezhudhina immutable objects-ku `__hash__` sync-aa irukkanum; unknown types-ku `NotImplemented` return pannunga!',
    ],
    analogy: [
      'Dunder methods are standard electrical plug pins: wire `__len__` and `__getitem__` properly and `for`, `in`, `reversed()`, and slicing work automatically!',
      'Standard 3-pin plug maadhiri: `__len__` + `__getitem__` wire pannita `for`, `reversed()`, slicing ellam automatic-aa work aagum!',
    ],
    tanglish: [
      'Rule: `__eq__` define pannittu `__hash__` eludhalana Python automatically class-a UNHASHABLE (`__hash__ = None`) aakidum!',
      '`__getattr__` attribute illana mattum run aagum; `__getattribute__` ALWAYS run aagum (infinite recursion trap!).',
    ],
    predict: {
      snippet: 'class Box:\n    def __init__(self, x): self.x = x\n    def __eq__(self, other): return isinstance(other, Box) and self.x == other.x\nprint(hash(Box(1)))',
      question: ['What happens when you call `hash(Box(1))` after overriding ONLY `__eq__` (no `__hash__`)?', '`__eq__` mattum override panni `__hash__` eludhalana `hash(Box(1))` enna tharum?'],
      options: [['Raises TypeError: unhashable type: Box', 'TypeError: unhashable type varum'], ['Returns 1', '1 return pannum']],
      answer: 0,
      feedback: ['Python sets `__hash__ = None` whenever you define custom `__eq__` without `__hash__`, protecting dicts/sets from broken hash invariants!', '`__eq__` maaththi `__hash__` vidama irundha Python safety-kaga `unhashable type` error podum!'],
    },
    worked: {
      title: ['Immutable Money Value Object with __add__ & __hash__', 'Money Dunder Protocol'],
      code: 'class Money:\n    def __init__(self, paise: int): self._p = paise\n    def __repr__(self): return f"Money({self._p})"\n    def __eq__(self, other): return isinstance(other, Money) and self._p == other._p\n    def __hash__(self): return hash(self._p)\n    def __add__(self, other):\n        if not isinstance(other, Money): return NotImplemented\n        return Money(self._p + other._p)',
      steps: [{ line: 7, text: ['Return `NotImplemented` (not `TypeError`!) on type mismatch so Python can try `other.__radd__`.', 'Unsupported type-ku `NotImplemented` return panna Python fallback `__radd__` try pannum.'] }],
    },
    parsonsPrompt: ['Order the sliceable custom collection dunder methods cleanly.', 'Sliceable sequence dunder class order pannunga.'],
    parsonsLines: [
      'class Ledger:',
      '    def __init__(self, items): self._items = list(items)',
      '    def __len__(self): return len(self._items)',
      '    def __getitem__(self, idx): return self._items[idx]',
      '    def __repr__(self): return f"Ledger({self._items!r})"',
    ],
    gap: {
      prompt: ['Return `NotImplemented` cleanly on foreign types inside `__add__`.', '`__add__` unknown type return keyword fill pannunga.'],
      starterCode: 'def __add__(self, other):\n    if not isinstance(other, Money):\n        return ___BLANK_1___\n    return Money(self.cents + other.___BLANK_2___)',
      solutionCode: 'def __add__(self, other):\n    if not isinstance(other, Money):\n        return NotImplemented\n    return Money(self.cents + other.cents)',
      blanks: [{ id: 'b1', placeholder: 'protocol sentinel', expected: 'NotImplemented' }, { id: 'b2', placeholder: 'attr', expected: 'cents' }],
    },
    freeCode: {
      starter: 'class CallableCounter:\n    def __init__(self, start: int = 0):\n        self.count = start\n    # Implement __call__(step=1) incrementing and returning count, and __repr__\n',
      solution: 'class CallableCounter:\n    def __init__(self, start: int = 0):\n        self.count = start\n    def __call__(self, step: int = 1) -> int:\n        self.count += step\n        return self.count\n    def __repr__(self) -> str:\n        return f"CallableCounter({self.count})"\n',
      hints: [
        ['Define `def __call__(self, step: int = 1) -> int:` modifying `self.count`.', '`__call__` method define pannunga.'],
        ['Return updated `self.count`.', 'Updated `self.count` return pannunga.'],
        ['Define `__repr__` returning `"CallableCounter(...)"`.', '`__repr__` implement pannunga.'],
      ],
      visibleTests: 'c = CallableCounter(5)\nassert c() == 6 and c(4) == 10 and "10" in repr(c)',
    },
    explain: {
      prompt: ['Why return `NotImplemented` instead of raising `TypeError` directly in `__add__` or `__eq__`?', '`__add__`-la `TypeError` raise panradhukku badhila yen `NotImplemented` return pannanum?'],
      answer: ['`NotImplemented` lets Python try the reflected method (`other.__radd__(self)`) before Python itself raises `TypeError` if neither side handles it.', 'Python `other.__radd__` try panna chance tharadhu `NotImplemented` thaan!'],
      keyPoints: [['Enables reflected __radd__ / __eq__ dispatch', 'Python raises TypeError automatically if both return NotImplemented']],
    },
    mcq: {
      prompt: ['What is the difference between `__getattr__` and `__getattribute__`?', '`__getattr__` vs `__getattribute__` difference enna?'],
      snippet: 'obj.some_attr',
      options: [['`__getattr__` fires ONLY when normal lookup fails; `__getattribute__` intercepts EVERY lookup', '`__getattr__` attr illana mattum; `__getattribute__` ellathukkum run aagum'], ['They are exact aliases', 'Rendum same']],
      answer: 0,
      explanation: ['Use `__getattr__` for lazy fallback attributes; override `__getattribute__` only cautiously using `super().__getattribute__`.', '`__getattr__` missing fallback; `__getattribute__` intercepts all!'],
    },
    codeChallenge: {
      prompt: ['Implement `Money(paise: int)` supporting `==`, `hash()`, `+` (`__add__`, returning `NotImplemented` for non-Money), `bool()` (`paise != 0`), and clean `__repr__`.', '`Money` class (`__eq__`, `__hash__`, `__add__`, `__bool__`, `__repr__`) implement pannunga.'],
      starter: 'class Money:\n    def __init__(self, paise: int):\n        self.paise = paise\n',
      solution: 'class Money:\n    def __init__(self, paise: int):\n        self.paise = paise\n    def __repr__(self) -> str:\n        return f"Money({self.paise})"\n    def __eq__(self, other: object) -> bool:\n        if not isinstance(other, Money): return NotImplemented\n        return self.paise == other.paise\n    def __hash__(self) -> int:\n        return hash(self.paise)\n    def __add__(self, other: object):\n        if not isinstance(other, Money): return NotImplemented\n        return Money(self.paise + other.paise)\n    def __bool__(self) -> bool:\n        return self.paise != 0\n',
      visibleTests: 'a, b = Money(150), Money(250)\nassert a + b == Money(400) and len({Money(150), a}) == 1 and not Money(0)',
      hiddenTests: 'assert (Money(10) != "10") is True and repr(Money(5)) == "Money(5)"',
      astRules: { required: ['ClassDef', 'FunctionDef', 'Return'] },
    },
    fsrs: { front: ['What happens if a class defines `__eq__` without `__hash__`?', 'Class-la `__eq__` irundhu `__hash__` illana enna aagum?'], back: ['Python marks the class unhashable (`__hash__ = None`) so instances cannot be placed in dicts or sets.', 'Class unhashable aagidum (`__hash__ = None`).'] },
    notYet: ['Implement `__eq__`, `__hash__`, `__add__`, `__bool__`, and `__repr__` cleanly using `isinstance(other, Money)` checks!', 'All 5 dunder methods `Money` class-la implement pannunga!'],
  }),

  buildAuthoredNode({
    id: 'p1-descriptors-metaclasses',
    phase: 'P1',
    title: ['Metaprogramming: Descriptors, __init_subclass__ & Metaclasses', 'Metaprogramming — Descriptors (__get__/__set__), __init_subclass__ & Metaclasses'],
    minutes: 35,
    kadaiTieIn: 'Demystify SQLAlchemy & Pydantic internals by building a PositiveInt Descriptor and `__init_subclass__` plugin registry.',
    prerequisites: ['p1-data-model-dunders'],
    tags: ['descriptors', 'metaclasses', 'init-subclass', 'metaprogramming', 'inspect'],
    hookPrompt: ['Discover how `@property`, instance methods, and ORMs share one exact engine: Python Descriptors (`__get__`, `__set__`, `__set_name__`)!', '`@property` & ORM columns pinnaadi irukura Descriptors (`__get__`/`__set__`) magic paaru!'],
    hookSnippet: 'class Field:\n    def __set_name__(self, owner, name): self.name = name\nprint("Descriptor captures field name automatically!")',
    explainerId: 'oop-explainer',
    plain: [
      'A Descriptor implements `__get__`, `__set__`, or `__delete__` (and `__set_name__(owner, name)` to learn its attribute name!). Data descriptors (`__get__` + `__set__`) beat instance `__dict__`; non-data descriptors (`__get__` only, like methods!) yield to instance `__dict__`. Prefer `__init_subclass__` for class registration hooks over complex custom `type` Metaclasses 90% of the time.',
      'Descriptor = `__get__`/`__set__` vaichirukura reusable validation object! Class creation hook-kku heavy Metaclasses-ku badhila `__init_subclass__` simple & clean!',
    ],
    analogy: [
      'A Descriptor is a programmable smart outlet installed on a class wall socket: every read or plug-in validates voltage automatically!',
      'Smart electric socket maadhiri: read/write panna ovvoru time-um descriptor voltage validate pannum!',
    ],
    tanglish: [
      'Lookup order memory aid: Data Descriptor > `instance.__dict__` > Non-Data Descriptor (methods!) > `Class.__dict__`!',
      'Interview answer: 90% cases-la `__init_subclass__` podhum; custom `class Meta(type)` ONLY syntax/namespace creation (`__prepare__`) control venumna mattum!',
    ],
    predict: {
      snippet: 'class Base:\n    registry = []\n    def __init_subclass__(cls, **kw):\n        super().__init_subclass__(**kw)\n        Base.registry.append(cls.__name__)\nclass StripePlugin(Base): pass\nprint(Base.registry)',
      question: ['What prints right after `class StripePlugin(Base): pass` is defined (before creating any instance)?', 'Instance create panradhukku munnadiye `Base.registry` enna print pannum?'],
      options: [['["StripePlugin"]', '["StripePlugin"]'], ['[] (empty until instantiated)', '[] (empty)']],
      answer: 0,
      feedback: ['`__init_subclass__` fires immediately when a subclass is DEFINED — making plugin registries zero-boilerplate!', 'Subclass define aagumbodhe `__init_subclass__` trigger aagum — plugin registry-ku super clean!'],
    },
    worked: {
      title: ['Reusable PositiveInt Descriptor + Private Key', 'Descriptor Attribute Validator'],
      code: 'class PositiveInt:\n    def __set_name__(self, owner, name): self.priv = f"_{name}"\n    def __get__(self, obj, objtype=None):\n        return self if obj is None else getattr(obj, self.priv)\n    def __set__(self, obj, value):\n        if not isinstance(value, int) or value <= 0: raise ValueError("Must be > 0")\n        setattr(obj, self.priv, value)',
      steps: [{ line: 2, text: ['`__set_name__` avoids passing `"qty"` twice; `obj is None` handles class-level inspection cleanly.', '`__set_name__` field name auto capture pannum; `obj is None` na `self` return pannunga.'] }],
    },
    parsonsPrompt: ['Order the clean Descriptor `__set_name__`, `__get__`, `__set__` lifecycle.', 'Descriptor lifecycle methods order pannunga.'],
    parsonsLines: [
      'class NonEmptyStr:',
      '    def __set_name__(self, owner, name): self.key = "_" + name',
      '    def __get__(self, obj, objtype=None): return self if obj is None else getattr(obj, self.key)',
      '    def __set__(self, obj, val):',
      '        if not isinstance(val, str) or not val.strip(): raise ValueError("Empty")',
      '        setattr(obj, self.key, val.strip())',
    ],
    gap: {
      prompt: ['Hook class registration via `__init_subclass__` and inspect descriptor class access (`obj is None`).', '`__init_subclass__` & `obj is None` blanks fill pannunga.'],
      starterCode: 'class Plugin:\n    def ___BLANK_1___(cls, **kw): plugins.append(cls)\nclass Desc:\n    def __get__(self, obj, cls=None):\n        if obj is ___BLANK_2___: return self',
      solutionCode: 'class Plugin:\n    def __init_subclass__(cls, **kw): plugins.append(cls)\nclass Desc:\n    def __get__(self, obj, cls=None):\n        if obj is None: return self',
      blanks: [{ id: 'b1', placeholder: 'subclass hook', expected: '__init_subclass__' }, { id: 'b2', placeholder: 'class access', expected: 'None' }],
    },
    freeCode: {
      starter: 'class PositiveNumber:\n    # Descriptor storing valid (> 0) int/float values; raise ValueError otherwise\n    pass\n',
      solution: 'class PositiveNumber:\n    def __set_name__(self, owner, name: str):\n        self.storage = f"_{name}"\n    def __get__(self, obj, objtype=None):\n        if obj is None: return self\n        return getattr(obj, self.storage)\n    def __set__(self, obj, value):\n        if isinstance(value, bool) or not isinstance(value, (int, float)) or value <= 0:\n            raise ValueError("Expected positive number")\n        setattr(obj, self.storage, value)\n',
      hints: [
        ['Capture field name inside `__set_name__(self, owner, name)`.', '`__set_name__`-la storage key save pannunga.'],
        ['Return `self` if `obj is None` in `__get__`.', 'Class access-ku `self` return pannunga.'],
        ['Reject `bool` (`isinstance(True, int)` is True!) and `<= 0` in `__set__`.', '`bool` & `<= 0` check panni `ValueError` raise pannunga.'],
      ],
      visibleTests: 'class Item:\n    price = PositiveNumber()\ni = Item(); i.price = 25\nassert i.price == 25',
    },
    explain: {
      prompt: ['Why do staff Python engineers choose `__init_subclass__` (or class decorators) before reaching for a custom Metaclass?', 'Custom Metaclass-ku badhila yen `__init_subclass__` prefer panranga?'],
      answer: ['Metaclasses stack awkwardly (incompatible metaclass layout conflicts in multiple inheritance), whereas `__init_subclass__` composes cleanly via `super()` with far simpler code.', 'Multiple inheritance-la metaclass conflicts varum; `__init_subclass__` `super()` vazhiya clean-aa compose aagum!'],
      keyPoints: [['Avoids metaclass inheritance conflicts', 'Far lower cognitive overhead']],
    },
    mcq: {
      prompt: ['Which Python built-in constructs are actually Descriptors under the hood?', 'Python-la edhellam internally Descriptors-aa work aagudhu?'],
      snippet: 'class User:\n    @property\n    def name(self): ...',
      options: [['Functions (methods), `@property`, `@classmethod`, and `@staticmethod`', 'Methods, `@property`, `@classmethod`, `@staticmethod` ellame!'], ['Only `@dataclass`', '@dataclass mattum']],
      answer: 0,
      explanation: ['Normal functions implement `__get__` so accessing `user.fn` returns a bound method passing `user` as `self`!', 'Regular functions-kku kooda `__get__` irukku (`bound method` bind panradhe adhaan)!'],
    },
    codeChallenge: {
      prompt: ['Build BOTH `MinLenStr(min_len: int)` descriptor (stripping & validating `len >= min_len`, else `ValueError`) AND `HandlerBase` with `__init_subclass__(cls, route: str = "")` storing `{route: cls}` in `HandlerBase.routes` whenever `route` is non-empty.', '`MinLenStr` Descriptor + `HandlerBase.__init_subclass__` registry ezhudhunga.'],
      starter: 'class MinLenStr:\n    def __init__(self, min_len: int): pass\n\nclass HandlerBase:\n    routes: dict = {}\n',
      solution: 'class MinLenStr:\n    def __init__(self, min_len: int):\n        self.min_len = min_len\n    def __set_name__(self, owner, name: str):\n        self.key = f"_{name}"\n    def __get__(self, obj, objtype=None):\n        return self if obj is None else getattr(obj, self.key)\n    def __set__(self, obj, val: str):\n        if not isinstance(val, str) or len(val.strip()) < self.min_len:\n            raise ValueError("Too short")\n        setattr(obj, self.key, val.strip())\n\nclass HandlerBase:\n    routes: dict = {}\n    def __init_subclass__(cls, route: str = "", **kwargs):\n        super().__init_subclass__(**kwargs)\n        if route:\n            HandlerBase.routes[route] = cls\n',
      visibleTests: 'class SKU(HandlerBase, route="/sku"):\n    code = MinLenStr(3)\ns = SKU(); s.code = " TEA "\nassert s.code == "TEA" and HandlerBase.routes["/sku"] is SKU',
      hiddenTests: 'try:\n    s.code = "a"\n    assert False\nexcept ValueError:\n    pass',
      astRules: { required: ['ClassDef', 'FunctionDef', 'Raise'] },
    },
    fsrs: { front: ['What happens in attribute lookup order between a Data Descriptor (`__get__` + `__set__`) and `instance.__dict__`?', 'Data Descriptor vs `instance.__dict__` precedence edhu high?'], back: ['Data Descriptors always win OVER `instance.__dict__` (even if the instance dict has a matching key).', 'Data Descriptor `instance.__dict__`-a override pannum!'] },
    notYet: ['Check `getattr(obj, self.key)` cleanly inside `__get__`, strip + `len < self.min_len` in `__set__`, and forward `**kwargs` to `super().__init_subclass__`!', '`__set_name__`, `__get__`, `__set__` & `__init_subclass__(cls, route="", **kwargs)` verify pannunga.'],
  }),

  buildAuthoredNode({
    id: 'p1-bytes-memoryview-io',
    phase: 'P1',
    title: ['Unicode, bytes, memoryview, CSV & Atomic File Writes', 'Binary & Atomic I/O — bytes, memoryview, unicodedata & os.replace'],
    minutes: 25,
    kadaiTieIn: 'Slice binary wire headers with zero-copy `memoryview` and write config files atomically via `os.replace`.',
    prerequisites: ['p1-json-filesystem'],
    tags: ['bytes', 'bytearray', 'memoryview', 'unicodedata', 'atomic-write', 'csv'],
    hookPrompt: ['Inspect why `bytes[:1000]` copies 1,000 bytes while `memoryview(buf)[:1000]` allocates ZERO extra payload copies!', '`bytes` slice copy vs `memoryview` zero-copy buffer view paaru!'],
    hookSnippet: 'raw = bytearray(b"KADAI_OK")\nmv = memoryview(raw)\nmv[6:8] = b"99"\nprint(raw)',
    plain: [
      '`str` holds Unicode code points; `.encode("utf-8")` produces immutable `bytes` octets (`bytearray` is mutable). `memoryview` slices binary buffers with ZERO copying — critical for network sockets/images. `unicodedata.normalize("NFC", s)` prevents visually identical accented characters from failing comparisons. On disk, write to a sibling temp file then call `os.replace(tmp, target)` so crashes never leave half-written corrupted JSON!',
      'Network/disk data `bytes` format-la irukkum (`str.encode("utf-8")`). Periya binary frames zero-copy-aa slice panna `memoryview`! File save panna crash safety-kku temp file + `os.replace` (atomic) podunga.',
    ],
    analogy: [
      'Atomic write (`tmp` + `os.replace`) is drafting a price sign on fresh cardboard and swapping it in 1 instant flip — customers never see a half-painted sign!',
      'Half-painted board-a kadaila vaikaama puthu board ready panni 1 second-la swap panradhu thaan atomic `os.replace`!',
    ],
    tanglish: [
      'Always pass `encoding="utf-8"` in `open()` — Windows default codepage Latin/cp1252 `₹` symbol-la crash aagum!',
      'CSV files open pannumbodhu `newline=""` podunga — illana Windows-la extra blank rows varum!',
    ],
    predict: {
      snippet: 'import unicodedata\na = "e\\u0301"  # e + combining accent\nb = "\\u00e9"    # precomposed e-acute\nprint(a == b, unicodedata.normalize("NFC", a) == unicodedata.normalize("NFC", b))',
      question: ['What does comparing unnormalized vs NFC-normalized Unicode strings output?', 'Unnormalized vs `NFC` normalized Unicode compare enna tharum?'],
      options: [['False, True', 'False, True (visually same aanalum bytes different!)'], ['True, True', 'True, True']],
      answer: 0,
      feedback: ['Canonically identical text can have different code point sequences (`NFD` vs `NFC`) — normalize first before hashing or deduplicating!', 'Paaka same character irundhaalum code points veraya irukalam — `NFC` normalize pannitu compare pannunga!'],
    },
    worked: {
      title: ['Zero-Copy Frame Header + Atomic File Replace', 'Atomic JSON Writer'],
      code: 'import os, tempfile\nfrom pathlib import Path\n\ndef atomic_write_text(dest: str, content: str) -> None:\n    p = Path(dest)\n    fd, tmp_path = tempfile.mkstemp(dir=p.parent, prefix=".tmp_")\n    try:\n        with os.fdopen(fd, "w", encoding="utf-8") as f:\n            f.write(content)\n        os.replace(tmp_path, dest)\n    except Exception:\n        if os.path.exists(tmp_path): os.unlink(tmp_path)\n        raise',
      steps: [{ line: 8, text: ['Create temp file in the SAME directory (`dir=p.parent`) so `os.replace` is atomic on the same filesystem!', 'Same folder-la temp file create panna `os.replace` atomic OS rename aagum!'] }],
    },
    parsonsPrompt: ['Order the safe zero-copy `memoryview` slice & atomic replace steps.', 'Atomic write & zero-copy steps order pannunga.'],
    parsonsLines: [
      'def patch_header(buf: bytearray, tag: bytes) -> bytes:',
      '    mv = memoryview(buf)',
      '    mv[:len(tag)] = tag',
      '    return bytes(buf)',
    ],
    gap: {
      prompt: ['Slice via zero-copy `memoryview` and perform atomic OS file swap.', '`memoryview` & `os.replace` fill pannunga.'],
      starterCode: 'view = ___BLANK_1___(payload)\n___BLANK_2___(tmp_path, dest_path)',
      solutionCode: 'view = memoryview(payload)\nos.replace(tmp_path, dest_path)',
      blanks: [{ id: 'b1', placeholder: 'zero-copy wrapper', expected: 'memoryview' }, { id: 'b2', placeholder: 'atomic rename', expected: 'os.replace' }],
    },
    freeCode: {
      starter: 'import unicodedata\n\ndef same_unicode_text(a: str, b: str) -> bool:\n    pass\n',
      solution: 'import unicodedata\n\ndef same_unicode_text(a: str, b: str) -> bool:\n    return unicodedata.normalize("NFC", a) == unicodedata.normalize("NFC", b)\n',
      hints: [
        ['Normalize both strings using `unicodedata.normalize("NFC", ...)`.', '`unicodedata.normalize("NFC", ...)` use pannunga.'],
        ['Compare the two normalized results with `==`.', 'Normalized strings `==` compare pannunga.'],
        ['Handles combining accents vs precomposed characters seamlessly.', 'Combining accents safe-aa match aagum.'],
      ],
      visibleTests: 'assert same_unicode_text("cafe\\u0301", "caf\\u00e9") is True',
    },
    explain: {
      prompt: ['Why can calling `open(path, "w").write(data)` corrupt production config files if power drops or a disk fills mid-write?', 'Direct `open(path, "w")` crash aana config file yen corrupt aagum?'],
      answer: ['`"w"` immediately truncates the old file to 0 bytes BEFORE new data flushes; if the process dies mid-write, both old and new versions are lost. Temp file + `os.replace` keeps the old file intact until the new one is complete.', '`"w"` modhal-laye old file-a empty pannidum; half-write-la crash aana full data lose aagum — temp + `os.replace` safe!'],
      keyPoints: [['"w" truncates immediately to 0 bytes', 'Same-dir os.replace is atomic rename']],
    },
    mcq: {
      prompt: ['Which Python type gives read/write access to slices of a `bytearray` WITHOUT copying underlying payload bytes?', 'Payload copy illaama `bytearray` slices edit panna edhu use aagum?'],
      snippet: 'buf = bytearray(1_000_000)\nslice_view = ???(buf)[100:500]',
      options: [['memoryview', 'memoryview'], ['bytes', 'bytes']],
      answer: 0,
      explanation: ['`memoryview` exposes the Python buffer protocol directly with zero extra memory allocation!', '`memoryview` buffer protocol moolam zero-copy view tharum!'],
    },
    codeChallenge: {
      prompt: ['Write `atomic_write_utf8(filepath: str, data: str) -> bytes` writing `data` as UTF-8 atomically via a temp file + `os.replace` cleanly (clean up temp on error) and returning the written UTF-8 `bytes`.', 'Temp file + `os.replace` atomic UTF-8 file writer ezhudhunga.'],
      starter: 'import os, tempfile\nfrom pathlib import Path\n\ndef atomic_write_utf8(filepath: str, data: str) -> bytes:\n    pass\n',
      solution: 'import os, tempfile\nfrom pathlib import Path\n\ndef atomic_write_utf8(filepath: str, data: str) -> bytes:\n    target = Path(filepath)\n    raw = data.encode("utf-8")\n    fd, tmp = tempfile.mkstemp(dir=target.parent)\n    try:\n        with os.fdopen(fd, "wb") as f:\n            f.write(raw)\n        os.replace(tmp, target)\n    except Exception:\n        if os.path.exists(tmp): os.unlink(tmp)\n        raise\n    return raw\n',
      visibleTests: 'with tempfile.TemporaryDirectory() as td:\n    p = os.path.join(td, "kadai.txt")\n    b = atomic_write_utf8(p, "₹Tea")\n    assert b == "₹Tea".encode("utf-8") and Path(p).read_text(encoding="utf-8") == "₹Tea"',
      hiddenTests: 'with tempfile.TemporaryDirectory() as td:\n    p = os.path.join(td, "empty.txt")\n    assert atomic_write_utf8(p, "") == b""',
      astRules: { required: ['FunctionDef', 'Import:os', 'Import:tempfile'] },
    },
    fsrs: { front: ['Why must `tempfile` be created in the SAME directory as the target file before calling `os.replace`?', '`os.replace` munnadi temp file yen same directory-la create pannanum?'], back: ['`os.replace` is only guaranteed atomic on POSIX/Windows when source and target live on the same filesystem/mount.', 'Same filesystem-la irundha thaan `os.replace` atomic rename guarantee tharum!'] },
    notYet: ['Use `tempfile.mkstemp(dir=target.parent)`, write UTF-8 bytes via `os.fdopen(fd, "wb")`, and swap with `os.replace(tmp, target)`!', '`mkstemp(dir=target.parent)` + `os.replace` check pannunga!'],
  }),

  buildAuthoredNode({
    id: 'p1-generics-variance',
    phase: 'P1',
    title: ['Advanced Typing: PEP 695 Generics, Variance, ParamSpec & Overloads', 'Advanced Typing — Generics [T], Variance, TypedDict, NewType & ParamSpec'],
    minutes: 30,
    kadaiTieIn: 'Catch OrderId vs UserId mixups at type-check time using `NewType`, `TypedDict`, PEP 695 `[T]`, and `ParamSpec`.',
    prerequisites: ['p1-type-hints', 'p1-protocols-pattern-matching'],
    tags: ['typing', 'generics', 'variance', 'typeddict', 'newtype', 'overload', 'paramspec'],
    hookPrompt: ['Prevent accidentally passing a `UserId(42)` into `cancel_order(order_id: OrderId)` with ZERO runtime overhead!', '`UserId` & `OrderId` rendu `int` irundhaalum mix aagama `NewType` & PEP 695 Generics `[T]` epdi guard pannudhu nu paaru!'],
    hookSnippet: 'from typing import NewType\nOrderId = NewType("OrderId", int)\noi = OrderId(101)\nprint("Runtime value is plain int:", oi, type(oi))',
    plain: [
      'Go beyond basic hints: Python 3.12+ PEP 695 introduces clean `def first[T](xs: Sequence[T]) -> T:` and `class Box[T]:`. Know Variance: mutable `list[Dog]` is INVARIANT (cannot pass where `list[Animal]` is expected because appending a `Cat` breaks it!), while read-only `Sequence[Dog]` is COVARIANT (`Sequence[Animal]`). Use `NewType` for zero-cost distinct IDs, `TypedDict` for structured dicts, `ParamSpec` to preserve decorator types, `@overload`, and Python 3.13 `TypeIs` narrowing.',
      'PEP 695 `[T]` syntax clean generics tharum! `list[Dog]` invariant (mutable!), read-only `Sequence[Dog]` covariant! `NewType` zero runtime cost-la IDs mixup thadukkum; `ParamSpec` decorator signature preserve pannum.',
    ],
    analogy: [
      'Passing a `list[Dog]` as `list[Animal]` lets a caller `.append(Cat())` into your Dog kennel! A read-only display shelf (`Sequence[Animal]`) avoids writes so `Sequence[Dog]` works safely.',
      '`list[Dog]`-a `list[Animal]` nu pass panna yaaro `Cat()`-a push pannalam! Read-only `Sequence` safe (`covariant`).',
    ],
    tanglish: [
      '`NewType("OrderId", int)` runtime-la just function returning plain `int` — zero performance penalty, 100% static mypy catch!',
      'Decorator typing panna `def wrap[F](fn: Callable[P, R]) -> Callable[P, R]:` with `ParamSpec` use pannunga — IDE autocomplete intact!',
    ],
    predict: {
      snippet: 'from typing import NewType\nOrderId = NewType("OrderId", int)\nprint(OrderId(5) + 10)',
      question: ['Does `OrderId(5)` create a slow wrapper object in RAM at Python runtime?', 'Runtime-la `OrderId(5)` slow wrapper object create pannuma?'],
      options: [['No — `NewType` returns plain `5` (`int`) at runtime with zero cost', 'Illa — runtime-la adhu pure `int` 5 mattum (zero overhead)!'], ['Yes, wraps inside a custom box class', 'Aama wrapper class']],
      answer: 0,
      feedback: ['`NewType` enforces distinct types ONLY in mypy/pyright static checks and disappears cleanly at runtime!', '`NewType` zero runtime cost — static type-checker mattum strict-aa pidikum!'],
    },
    worked: {
      title: ['PEP 695 Generic Stack + ParamSpec Safe Decorator', 'Modern Python 3.12+ Typing'],
      code: 'from collections.abc import Callable, Sequence\nfrom typing import NewType, ParamSpec, TypeVar\n\nOrderId = NewType("OrderId", int)\nP = ParamSpec("P")\nR = TypeVar("R")\n\ndef first_or_none[T](items: Sequence[T]) -> T | None:\n    return items[0] if items else None',
      steps: [{ line: 7, text: ['Accept covariant `Sequence[T]` instead of invariant `list[T]` when you only read items!', 'Read mattum panrom na `list[T]` vida `Sequence[T]` wide-aa work aagum!'] }],
    },
    parsonsPrompt: ['Order the typed `TypedDict` + `NewType` payload spec cleanly.', 'TypedDict & NewType lines order pannunga.'],
    parsonsLines: [
      'from typing import TypedDict, NewType',
      'UserId = NewType("UserId", int)',
      'class AuditEntry(TypedDict):',
      '    user_id: UserId',
      '    action: str',
    ],
    gap: {
      prompt: ['Accept read-only covariant `Sequence[T]` and distinguish `UserId` via `NewType`.', '`Sequence` & `NewType` blanks fill pannunga.'],
      starterCode: 'from collections.abc import ___BLANK_1___\nfrom typing import ___BLANK_2___\nUserId = NewType("UserId", int)\ndef head[T](seq: Sequence[T]) -> T: return seq[0]',
      solutionCode: 'from collections.abc import Sequence\nfrom typing import NewType\nUserId = NewType("UserId", int)\ndef head[T](seq: Sequence[T]) -> T: return seq[0]',
      blanks: [{ id: 'b1', placeholder: 'covariant seq', expected: 'Sequence' }, { id: 'b2', placeholder: 'distinct id type', expected: 'NewType' }],
    },
    freeCode: {
      starter: 'from collections.abc import Callable\nfrom functools import wraps\nfrom typing import ParamSpec, TypeVar\n\nP = ParamSpec("P")\nR = TypeVar("R")\n\ndef audit_call(fn: Callable[P, R]) -> Callable[P, R]:\n    # Preserve signature and increment fn.calls counter on each call\n    pass\n',
      solution: 'from collections.abc import Callable\nfrom functools import wraps\nfrom typing import ParamSpec, TypeVar\n\nP = ParamSpec("P")\nR = TypeVar("R")\n\ndef audit_call(fn: Callable[P, R]) -> Callable[P, R]:\n    @wraps(fn)\n    def wrapper(*args: P.args, **kwargs: P.kwargs) -> R:\n        wrapper.calls += 1  # type: ignore[attr-defined]\n        return fn(*args, **kwargs)\n    wrapper.calls = 0  # type: ignore[attr-defined]\n    return wrapper\n',
      hints: [
        ['Decorate the inner `wrapper(*args: P.args, **kwargs: P.kwargs) -> R` with `@wraps(fn)`.', '`@wraps(fn)` + `P.args` / `P.kwargs` podunga.'],
        ['Initialize `wrapper.calls = 0` before returning `wrapper`.', '`wrapper.calls = 0` initialize pannunga.'],
        ['Increment `wrapper.calls += 1` before returning `fn(*args, **kwargs)`.', 'Call-la increment panni `fn` result return pannunga.'],
      ],
      visibleTests: '@audit_call\ndef add(a: int, b: int) -> int: return a + b\nassert add(2, 3) == 5 and add.calls == 1',
    },
    explain: {
      prompt: ['Why does `mypy` reject passing `list[Dog]` into `def feed_all(animals: list[Animal])`?', '`list[Animal]` parameter-ku `list[Dog]` pass panna `mypy` yen reject pannum?'],
      answer: ['Because `feed_all` is allowed to mutate the list by doing `animals.append(Cat())`, which would corrupt the caller\'s `list[Dog]`! Use `Sequence[Animal]` for read-only params.', '`feed_all` ulla `animals.append(Cat())` panna `list[Dog]` corrupt aagidum (mutable = invariant)! Read-only na `Sequence[Animal]` podunga!'],
      keyPoints: [['Mutable collections are invariant', 'Read-only Sequence is covariant']],
    },
    mcq: {
      prompt: ['Which typing tool preserves the exact parameter names and types of a decorated function?', 'Decorated function parameter signature preserve panra typing helper edhu?'],
      snippet: 'def deco(fn: Callable[???, R]) -> Callable[???, R]: ...',
      options: [['ParamSpec (`P.args`, `P.kwargs`)', 'ParamSpec (`P.args`, `P.kwargs`)'], ['Any', 'Any (wipes autocomplete)']],
      answer: 0,
      explanation: ['`ParamSpec` forwards exact parameter signatures through decorators cleanly!', '`ParamSpec` signature & IDE autocomplete preserve pannum!'],
    },
    codeChallenge: {
      prompt: ['Write PEP 695 generic `class TypedCache[K, V]:` with `get_or_set(self, key: K, factory: Callable[[], V]) -> V`, plus `OrderDict(TypedDict)` (`id: int`, `status: str`) and `CustomerId = NewType("CustomerId", int)`.', 'PEP 695 generic `TypedCache[K, V]`, `TypedDict` matrum `NewType` ezhudhunga.'],
      starter: 'from collections.abc import Callable\nfrom typing import NewType, TypedDict\n\nCustomerId = NewType("CustomerId", int)\n',
      solution: 'from collections.abc import Callable\nfrom typing import NewType, TypedDict\n\nCustomerId = NewType("CustomerId", int)\n\nclass OrderDict(TypedDict):\n    id: int\n    status: str\n\nclass TypedCache[K, V]:\n    def __init__(self):\n        self._store: dict[K, V] = {}\n    def get_or_set(self, key: K, factory: Callable[[], V]) -> V:\n        if key not in self._store:\n            self._store[key] = factory()\n        return self._store[key]\n',
      visibleTests: 'cache: TypedCache[CustomerId, OrderDict] = TypedCache()\ncid = CustomerId(7)\nres = cache.get_or_set(cid, lambda: {"id": 1, "status": "ok"})\nassert res["status"] == "ok" and cache.get_or_set(cid, lambda: {"id": 9, "status": "bad"})["id"] == 1',
      hiddenTests: 'assert isinstance(CustomerId(5), int)',
      astRules: { required: ['ClassDef', 'FunctionDef', 'ImportFrom:typing'] },
    },
    fsrs: { front: ['Why use `Sequence[T]` over `list[T]` in read-only function signatures?', 'Read-only parameter-la `list[T]` vida yen `Sequence[T]` best?'], back: ['`Sequence[T]` is covariant and accepts `list`, `tuple`, and subtypes safely.', '`Sequence[T]` covariant & flexible (`list`/`tuple` + subtypes accept pannum).'] },
    notYet: ['Define `OrderDict(TypedDict)` (`id: int`, `status: str`) and `class TypedCache[K, V]:` checking `if key not in self._store:` cleanly!', 'PEP 695 `class TypedCache[K, V]` + `OrderDict(TypedDict)` verify pannunga.'],
  }),

  buildAuthoredNode({
    id: 'p1-heapq-bisect-collections',
    phase: 'P1',
    title: ['Stdlib DS Mastery: heapq, bisect, Counter, Enum & TopologicalSorter', 'Stdlib Data Structures — heapq, bisect, Counter, ChainMap, StrEnum & DAG'],
    minutes: 30,
    kadaiTieIn: 'Schedule VIP orders via `heapq`, price lookup slabs via `bisect`, and order init steps via `TopologicalSorter`.',
    prerequisites: ['p1-dicts-sets', 'p1-lists-indexing'],
    tags: ['heapq', 'bisect', 'counter', 'chainmap', 'enum', 'topological-sorter'],
    hookPrompt: ['Discover why sorting on every insert is $O(N \\log N)$ while `heapq` pops min priority in $O(\\log N)$ and `graphlib.TopologicalSorter` solves DAGs in $O(V+E)$!', 'Sort repeated-aa pannama `heapq`, `bisect`, `Counter`, `TopologicalSorter` use panra speed paaru!'],
    hookSnippet: 'import heapq\nh = [(2, "std"), (1, "vip")]\nheapq.heapify(h)\nprint("Next dispatch:", heapq.heappop(h))',
    plain: [
      'Master Python\'s built-in algorithm toolbox: `heapq` (min-heap with `(prio, seq, obj)` tie-breakers so uncomparable objects never crash!), `bisect` (`bisect_right` for slab brackets in $O(\\log N)$), `collections.Counter`/`ChainMap` (layered config `cli > env > defaults`), `enum.StrEnum`/`Flag` (type-safe statuses), and `graphlib.TopologicalSorter` (ordering tasks & catching cycles cleanly).',
      '`heapq` min-heap (equal prio crash aagama `(prio, seq, item)` tuple podunga!), `bisect` range brackets, `Counter` frequency, `ChainMap` layered config, `StrEnum` statuses, `TopologicalSorter` dependency order!',
    ],
    analogy: [
      '`heapq` is a hospital triage desk (always treats highest priority next in $O(\\log N)$); `bisect` jumps right to the tax bracket table row; `ChainMap` checks personal override sticky note before reading the master manual.',
      'Hospital emergency queue `heapq`; tax slab bracket jump `bisect`; override lookup board `ChainMap`.',
    ],
    tanglish: [
      'Classic `heapq` crash: `heapq.heappush(h, (1, obj_a))` then `(1, obj_b)` raises `TypeError: < not supported between instances` if `obj` isn\'t orderable! Always insert monotonic counter `(prio, seq, obj)`!',
      '`enum.StrEnum` JSON/SQL strings kooda direct-aa serialize aagum (`Status.PAID == "paid"` True!).',
    ],
    predict: {
      snippet: 'import bisect\nslabs = [100, 500, 1000]  # tiers: <100 -> 0%, 100..499 -> 5%, 500..999 -> 10%, >=1000 -> 15%\nprint(bisect.bisect_right(slabs, 500))',
      question: ['What slab index does `bisect_right([100, 500, 1000], 500)` return for exact boundary `500`?', 'Exact threshold `500`-kku `bisect_right` entha index tharum?'],
      options: [['2 (puts >=500 into the 10% tier cleanly)', '2 (`>=500` tier index 2!)'], ['1 (stays in <500 tier)', '1']],
      answer: 0,
      feedback: ['`bisect_right` inserts AFTER equal boundary elements, mapping exact `500` to `>=500` (index 2) cleanly!', '`bisect_right` equal values-kku right side pogum -> index 2 (`10%`)!'],
    },
    worked: {
      title: ['VIP Dispatch Queue + Dependency Orderer', 'Heapq & TopologicalSorter'],
      code: 'import heapq\nfrom graphlib import TopologicalSorter\n\n# DAG: build depends on compile; compile depends on deps\nts = TopologicalSorter({"build": ["compile"], "compile": ["deps"]})\nprint("Order:", list(ts.static_order()))',
      steps: [{ line: 5, text: ['`static_order()` yields dependencies BEFORE dependents and raises `CycleError` on circular graphs!', '`static_order()` dependencies modhal-la tharum; cycle irundha `CycleError` raise pannum!'] }],
    },
    parsonsPrompt: ['Order the cycle-safe DAG topological sorter + heap tie-breaker.', 'DAG & heapq tie-breaker code lines order pannunga.'],
    parsonsLines: [
      'import heapq',
      'def push_task(q: list, prio: int, seq: int, item: dict) -> None:',
      '    heapq.heappush(q, (prio, seq, item))',
    ],
    gap: {
      prompt: ['Use `bisect_right` for discount tiers and `ChainMap` for layered config overrides.', '`bisect_right` & `ChainMap` blanks fill pannunga.'],
      starterCode: 'idx = bisect.___BLANK_1___([100, 500, 1000], cart_total)\ncfg = ___BLANK_2___(cli_overrides, env_vars, defaults)',
      solutionCode: 'idx = bisect.bisect_right([100, 500, 1000], cart_total)\ncfg = ChainMap(cli_overrides, env_vars, defaults)',
      blanks: [{ id: 'b1', placeholder: 'right boundary', expected: 'bisect_right' }, { id: 'b2', placeholder: 'layered map', expected: 'ChainMap' }],
    },
    freeCode: {
      starter: 'import bisect\n\ndef discount_rate(order_rs: int) -> int:\n    # <200 -> 0%, 200..499 -> 5%, 500..999 -> 10%, >=1000 -> 15%\n    pass\n',
      solution: 'import bisect\n\ndef discount_rate(order_rs: int) -> int:\n    thresholds = [200, 500, 1000]\n    rates = [0, 5, 10, 15]\n    return rates[bisect.bisect_right(thresholds, order_rs)]\n',
      hints: [
        ['Store thresholds `[200, 500, 1000]` and parallel rates `[0, 5, 10, 15]`.', 'Thresholds + rates lists podunga.'],
        ['Use `bisect.bisect_right(thresholds, order_rs)` to locate tier index.', '`bisect.bisect_right` index edunga.'],
        ['Return `rates[idx]`.', '`rates[idx]` return pannunga.'],
      ],
      visibleTests: 'assert discount_rate(199) == 0 and discount_rate(200) == 5 and discount_rate(1000) == 15',
    },
    explain: {
      prompt: ['Why should `heapq` items include a sequence tie-breaker `(priority, seq, payload)` when `payload` is a dict?', 'Heap item `dict` irundha yen `(prio, seq, dict)` tuple podanum?'],
      answer: ['If two items share equal `priority`, Python compares the next tuple element; `dict < dict` raises `TypeError`!', 'Priority tie aana Python next element compare pannum; `dict < dict` crash aagum (`seq` int fix pannum)!'],
      keyPoints: [['Equal priorities compare tuple item #2', 'Monotonic integer breaks ties safely']],
    },
    mcq: {
      prompt: ['What happens if `graphlib.TopologicalSorter` encounters `A -> B -> A`?', 'Cycle irundha `TopologicalSorter` enna seiyyum?'],
      snippet: 'list(TopologicalSorter({"A": ["B"], "B": ["A"]}).static_order())',
      options: [['Raises `graphlib.CycleError`', '`CycleError` raise pannum'], ['Loops infinitely', 'Infinite loop pogum']],
      answer: 0,
      explanation: ['`TopologicalSorter` detects cycles explicitly via `CycleError`!', 'Cycle kandupudicha udane `CycleError` raise pannum!'],
    },
    codeChallenge: {
      prompt: ['Write `top_vip_dispatch(tasks: list[tuple[int, dict]]) -> list[str]` returning `item["id"]` ordered by lowest priority number first (ties broken FIFO by arrival order cleanly using `heapq`), AND `resolve_dag(deps: dict[str, list[str]]) -> list[str]` using `graphlib.TopologicalSorter`.', '`heapq` FIFO tie-breaker dispatch + `TopologicalSorter` DAG resolver ezhudhunga.'],
      starter: 'import heapq\nfrom graphlib import TopologicalSorter\n\ndef top_vip_dispatch(tasks: list[tuple[int, dict]]) -> list[str]:\n    pass\n\ndef resolve_dag(deps: dict[str, list[str]]) -> list[str]:\n    pass\n',
      solution: 'import heapq\nfrom graphlib import TopologicalSorter\n\ndef top_vip_dispatch(tasks: list[tuple[int, dict]]) -> list[str]:\n    h = [(prio, idx, d) for idx, (prio, d) in enumerate(tasks)]\n    heapq.heapify(h)\n    out = []\n    while h:\n        _, _, d = heapq.heappop(h)\n        out.append(d["id"])\n    return out\n\ndef resolve_dag(deps: dict[str, list[str]]) -> list[str]:\n    return list(TopologicalSorter(deps).static_order())\n',
      visibleTests: 't = [(2, {"id": "o1"}), (1, {"id": "vip1"}), (1, {"id": "vip2"})]\nassert top_vip_dispatch(t) == ["vip1", "vip2", "o1"]\nassert resolve_dag({"api": ["db"], "db": []}) == ["db", "api"]',
      hiddenTests: 'from graphlib import CycleError\ntry:\n    resolve_dag({"a": ["b"], "b": ["a"]})\n    assert False\nexcept CycleError:\n    pass',
      astRules: { required: ['FunctionDef', 'Import:heapq', 'ImportFrom:graphlib'] },
    },
    fsrs: { front: ['What is the difference between `bisect_left` and `bisect_right` on equal items?', 'Equal elements irukkumbodhu `bisect_left` vs `bisect_right` difference enna?'], back: ['`bisect_left` returns index BEFORE existing equals; `bisect_right` returns index AFTER existing equals.', '`bisect_left` munnaadi; `bisect_right` pinnaadi index tharum.'] },
    notYet: ['Include `idx` inside `(prio, idx, d)` so dicts are never directly compared, and call `list(TopologicalSorter(deps).static_order())`!', '`(prio, idx, d)` tuple + `TopologicalSorter(deps).static_order()` check pannunga!'],
  }),

  buildAuthoredNode({
    id: 'p1-exception-groups-exitstack',
    phase: 'P1',
    title: ['ExceptionGroup (except*), yield from, Coroutines & ExitStack', 'Flow Control & Contexts — ExceptionGroup, yield from, send() & ExitStack'],
    minutes: 30,
    kadaiTieIn: 'Handle concurrent multi-error failures with `ExceptionGroup`/`except*` and open dynamic resource sets with `ExitStack`.',
    prerequisites: ['p1-context-managers', 'p1-iterators-generators'],
    tags: ['exception-group', 'except-star', 'exitstack', 'yield-from', 'for-else'],
    hookPrompt: ['Discover `ExceptionGroup` + `except*` (critical for `asyncio.TaskGroup`!) and `contextlib.ExitStack` for dynamic `with` loops!', '`asyncio.TaskGroup` multi-error `except*` matrum variable files-kku `ExitStack` epdi work aagudhu nu paaru!'],
    hookSnippet: 'try:\n    raise ExceptionGroup("batch", [ValueError("v"), KeyError("k")])\nexcept* ValueError as eg:\n    print("Caught ValueErrors:", len(eg.exceptions))',
    explainerId: 'call-stack-explainer',
    plain: [
      'Modern Python flow mastery covers: `for...else` / `while...else` (`else` runs ONLY if loop finished without `break` — clean search loops!); generator delegation `yield from` + `.send(val)`/`.close()` (`GeneratorExit`); Python 3.11+ `ExceptionGroup` + `except*` handling multiple independent concurrent errors cleanly; and `contextlib.ExitStack` (dynamic number of `with` contexts) + `contextlib.suppress`.',
      'Loop `break` illama mudinja `for...else` run aagum! Generators `.send()` + `yield from` support pannum. Concurrent multiple errors handle panna `ExceptionGroup` + `except*`; dynamic `with` files-ku `ExitStack`!',
    ],
    analogy: [
      'Regular `except` handles ONE falling plate; `except*` sorts a whole crashing tray (`ValueError` plates to left bin, `KeyError` bowls to right bin) without dropping any!',
      'Single error-ku `except`; concurrent batch-la multiple errors vandha type-wise split panni handle panradhu `except*`!',
    ],
    tanglish: [
      'Remember `for...else`: `else:` = "NO BREAK happened" (loop empty-aa irundhaalum break illadha naala `else:` run aagum)!',
      'Variable list of files open panna `with ExitStack() as stack:` -> `[stack.enter_context(open(p)) for p in paths]` super clean!',
    ],
    predict: {
      snippet: 'for x in [2, 4, 6]:\n    if x == 5: break\nelse:\n    print("NOT_FOUND")',
      question: ['Does `"NOT_FOUND"` print?', 'Loop break aagalana `else:` run aaguma?'],
      options: [['Yes — "NOT_FOUND" prints because `break` never executed', 'Aama — `break` nadakala so `else` print pannum'], ['No', 'Illa']],
      answer: 0,
      feedback: ['Think of `for...else` as `for...nobreak` — it executes whenever the loop exhausts cleanly without hitting `break`!', '`for...else` na `if no break occurred:` — clean search miss handler!'],
    },
    worked: {
      title: ['Dynamic Resource Opening with contextlib.ExitStack', 'ExitStack Multi-Context Cleanup'],
      code: 'from contextlib import ExitStack\n\ndef read_many(paths: list[str]) -> list[str]:\n    with ExitStack() as stack:\n        handles = [stack.enter_context(open(p, encoding="utf-8")) for p in paths]\n        return [h.read() for h in handles]',
      steps: [{ line: 5, text: ['Even if opening file #4 fails, `ExitStack` closes files #1–#3 automatically in LIFO order!', '4th file fail aanalum munna open panna 3 files-um `ExitStack` auto close pannum!'] }],
    },
    parsonsPrompt: ['Order the `ExceptionGroup` + `except*` selective handler cleanly.', '`ExceptionGroup` + `except*` handler order pannunga.'],
    parsonsLines: [
      'def filter_errors():',
      '    try:',
      '        raise ExceptionGroup("bad", [ValueError("v1"), TypeError("t1")])',
      '    except* ValueError as ve:',
      '        return [str(e) for e in ve.exceptions]',
    ],
    gap: {
      prompt: ['Enter N contexts dynamically inside `ExitStack` and yield subgenerator values via `yield from`.', '`ExitStack.enter_context` & `yield from` fill pannunga.'],
      starterCode: 'with ExitStack() as st:\n    files = [st.___BLANK_1___(open(p)) for p in paths]\ndef flatten(seqs):\n    for s in seqs: ___BLANK_2___ s',
      solutionCode: 'with ExitStack() as st:\n    files = [st.enter_context(open(p)) for p in paths]\ndef flatten(seqs):\n    for s in seqs: yield from s',
      blanks: [{ id: 'b1', placeholder: 'register cm', expected: 'enter_context' }, { id: 'b2', placeholder: 'delegate iter', expected: 'yield from' }],
    },
    freeCode: {
      starter: 'from contextlib import ExitStack\n\ndef cleanup_tracker(names: list[str], events: list[str]) -> list[str]:\n    # Open custom CMs for each name using ExitStack cleanly\n    pass\n',
      solution: 'from contextlib import ExitStack, contextmanager\n\ndef cleanup_tracker(names: list[str], events: list[str]) -> list[str]:\n    @contextmanager\n    def track(n: str):\n        events.append(f"+{n}")\n        try: yield n\n        finally: events.append(f"-{n}")\n    with ExitStack() as stack:\n        opened = [stack.enter_context(track(n)) for n in names]\n        return opened\n',
      hints: [
        ['Define a `@contextmanager` logging `+{n}` before `yield` and `-{n}` in `finally:`.', 'Track context manager ezhudhunga.'],
        ['Inside `with ExitStack() as stack:`, call `stack.enter_context(track(n))` for each name.', '`stack.enter_context` loop-la call pannunga.'],
        ['Return `opened` while `ExitStack` reverses cleanup (`-b`, `-a`).', 'LIFO cleanup check pannunga.'],
      ],
      visibleTests: 'ev = []\nassert cleanup_tracker(["a", "b"], ev) == ["a", "b"] and ev == ["+a", "+b", "-b", "-a"]',
    },
    explain: {
      prompt: ['How does `except* ValueError` differ from normal `except ValueError` when an `ExceptionGroup` contains BOTH `ValueError` and `KeyError`?', 'Normal `except` vs `except*` `ExceptionGroup`-la epdi behave pannum?'],
      answer: ['`except* ValueError` extracts and handles ONLY the `ValueError` leaves while re-raising the remaining unhandled `KeyError` sub-group!', '`except*` match aana errors-a mattum handle pannitu micha unhandled `KeyError`-a propagate pannum!'],
      keyPoints: [['Handles partial matching sub-groups', 'Essential for asyncio.TaskGroup']],
    },
    mcq: {
      prompt: ['In what order does `ExitStack` call `__exit__` on entered context managers?', '`ExitStack` registered resources-a entha order-la close pannum?'],
      snippet: 'st.enter_context(A); st.enter_context(B)',
      options: [['LIFO (Reverse order: B closes first, then A)', 'Reverse LIFO (B first, A second)'], ['FIFO', 'FIFO']],
      answer: 0,
      explanation: ['Just like nested `with A: with B:`, inner resource B closes before outer resource A!', 'Nested `with` blocks maadhiri last-in first-out (`B` then `A`)!'],
    },
    codeChallenge: {
      prompt: ['Write `split_batch_errors(items: list[str]) -> tuple[list[str], int]` attempting `int(x)` on each (raising `ValueError` or `TypeError`), wrapping failures into `ExceptionGroup`, catching ONLY `ValueError` via `except* ValueError` to return `(valid_strs, value_err_count)`, letting any `TypeError` propagate cleanly.', '`ExceptionGroup` + `except* ValueError` handler + `yield from` helper `flatten_items(nested)` ezhudhunga.'],
      starter: 'def flatten_items(nested: list[list[str]]):\n    pass\n\ndef split_batch_errors(items: list) -> tuple[list, int]:\n    pass\n',
      solution: 'def flatten_items(nested: list[list[str]]):\n    for sub in nested:\n        yield from sub\n\ndef split_batch_errors(items: list) -> tuple[list, int]:\n    valid, errs = [], []\n    for x in items:\n        try:\n            valid.append(int(x))\n        except (ValueError, TypeError) as e:\n            errs.append(e)\n    v_count = 0\n    if errs:\n        try:\n            raise ExceptionGroup("batch", errs)\n        except* ValueError as eg:\n            v_count = len(eg.exceptions)\n    return valid, v_count\n',
      visibleTests: 'assert list(flatten_items([["a"], ["b", "c"]])) == ["a", "b", "c"]\nassert split_batch_errors(["10", "bad", "20"]) == ([10, 20], 1)',
      hiddenTests: 'try:\n    split_batch_errors(["bad", None])\n    assert False\nexcept* TypeError as tg:\n    assert len(tg.exceptions) == 1',
      astRules: { required: ['FunctionDef', 'YieldFrom', 'TryStar'] },
    },
    fsrs: { front: ['What two keywords delegate generator iteration and split `ExceptionGroup` branches?', 'Generator delegate + `ExceptionGroup` split panra 2 Python features enna?'], back: ['`yield from` delegates sub-iterables; `except*` handles matched sub-exceptions in an `ExceptionGroup`.', '`yield from` & `except*`.'] },
    notYet: ['Use `yield from sub` inside `flatten_items`, and `raise ExceptionGroup("batch", errs)` inside `try: ... except* ValueError as eg:`!', '`yield from` & `ExceptionGroup` + `except* ValueError` verify pannunga.'],
  }),

  buildAuthoredNode({
    id: 'p1-cpython-bytecode-gil',
    phase: 'P1',
    title: ['CPython Internals: dis Bytecode, Free-Threading, Subprocess & Logging', 'CPython Internals — dis bytecode, GIL vs 3.13t, safe subprocess & logging'],
    minutes: 30,
    kadaiTieIn: 'Inspect bytecode via `dis`, run external CLI checks safely (`shell=False`), and wire structured JSON `logging`.',
    prerequisites: ['p1-gc-memory-internals'],
    tags: ['cpython', 'bytecode', 'dis', 'gil', 'subprocess', 'logging'],
    hookPrompt: ['Inspect raw CPython VM stack instructions via `dis.dis` and spot why `subprocess.run(..., shell=True)` creates command injection!', '`dis.dis` CPython bytecode + `subprocess` `shell=False` command-injection security paaru!'],
    hookSnippet: 'import dis\ndef add(a, b): return a + b\ndis.dis(add)',
    explainerId: 'memory-model-explainer',
    plain: [
      'CPython compiles `.py` -> Tokenizer -> PEG Parser -> AST -> Stack VM Bytecode (`dis.dis`, cached in `__pycache__/*.pyc`). Only 1 thread executes bytecode at once under the GIL (though C extensions like `hashlib`/`numpy`/`sqlite3` and I/O release it — and Python 3.13 adds experimental `python3.13t` PEP 703 nogil!). Also master stdlib production safety: `subprocess.run(list_argv, shell=False, check=True, timeout=...)` and `logging.getLogger(__name__)` with lazy `%s` args + structured JSON formatting.',
      'CPython source-a AST -> Bytecode (`dis.dis`) aaki stack VM-la run pannum; GIL CPU thread mutex (3.13t experimental nogil varudhu). Production CLI calls-kku always `subprocess.run([...], shell=False)` & lazy `logger.info("%s", x)` use pannunga!',
    ],
    analogy: [
      'Bytecode is CPython\'s kitchen ticket shorthand; `subprocess(shell=False)` hands verified ingredients directly to the chef without letting an attacker type `"; rm -rf /"` on the order slip.',
      'Bytecode VM order shorthand; `shell=False` argument list passing command injection-a 100% thadukkum!',
    ],
    tanglish: [
      'NEVER `logger.info(f"User {uid}")` inside hot loops if DEBUG is off — always lazy `%s` (`logger.info("User %s", uid)`) so disabled logs spend zero formatting CPU!',
      '`subprocess.run(f"ls {user_dir}", shell=True)` = instant Command Injection bug! Always list `[cmd, arg]`, `shell=False`!',
    ],
    predict: {
      snippet: 'import logging\nlog = logging.getLogger("kadai")\nlog.setLevel(logging.WARNING)\nlog.info("Heavy: %s", 123)',
      question: ['If logger level is `WARNING`, is the `"Heavy: %s"` string interpolation ever formatted for `log.info(...)`?', '`WARNING` level-la irukkumbodhu `log.info("Heavy: %s", 123)` string format aaguma?'],
      options: [['No — lazy `%s` skips formatting completely when below level', 'Illa — level match aagalana formatting skip panni CPU save pannum'], ['Yes, always formats eagerly', 'Always format pannum']],
      answer: 0,
      feedback: ['Lazy `%s` arguments avoid string allocation when log levels filter out debug/info chatter!', 'Lazy `%s` formatting below-threshold messages-ku zero CPU cost!'],
    },
    worked: {
      title: ['Structured JSON Log Formatter + Safe Subprocess Call', 'JSON Formatter & Safe Subprocess'],
      code: 'import json, logging\n\nclass JsonFormatter(logging.Formatter):\n    def format(self, record: logging.LogRecord) -> str:\n        return json.dumps({"lvl": record.levelname, "msg": record.getMessage()})',
      steps: [{ line: 5, text: ['Subclass `logging.Formatter` returning compact JSON lines ready for ELK/Datadog ingestion.', '`logging.Formatter` subclass panni structured JSON log line emit pannunga!'] }],
    },
    parsonsPrompt: ['Order the command-injection-safe subprocess + bytecode inspector snippet.', 'Safe subprocess & dis check lines order pannunga.'],
    parsonsLines: [
      'import subprocess',
      'def safe_argv(cmd: str, filename: str) -> list[str]:',
      '    if ".." in filename or "/" in filename: raise ValueError("Invalid")',
      '    return [cmd, filename]',
    ],
    gap: {
      prompt: ['Disable shell interpolation cleanly and write a JSON `logging.Formatter`.', '`shell=False` & `logging.Formatter` blanks fill pannunga.'],
      starterCode: 'res = subprocess.run(["python", "-V"], ___BLANK_1___=False, capture_output=True)\nclass JsonFmt(logging.___BLANK_2___): pass',
      solutionCode: 'res = subprocess.run(["python", "-V"], shell=False, capture_output=True)\nclass JsonFmt(logging.Formatter): pass',
      blanks: [{ id: 'b1', placeholder: 'disable shell', expected: 'shell' }, { id: 'b2', placeholder: 'log base class', expected: 'Formatter' }],
    },
    freeCode: {
      starter: 'import dis\n\ndef bytecode_opnames(fn) -> list[str]:\n    # Return list of bytecode opname strings via dis.get_instructions(fn)\n    pass\n',
      solution: 'import dis\n\ndef bytecode_opnames(fn) -> list[str]:\n    return [ins.opname for ins in dis.get_instructions(fn)]\n',
      hints: [
        ['Call `dis.get_instructions(fn)` to iterate CPython bytecode instructions.', '`dis.get_instructions(fn)` iterate pannunga.'],
        ['Each instruction object exposes `.opname`.', '`ins.opname` attribute edunga.'],
        ['Return `[ins.opname for ins in dis.get_instructions(fn)]`.', 'Opnames list return pannunga.'],
      ],
      visibleTests: 'def double(x): return x * 2\nops = bytecode_opnames(double)\nassert any("BINARY_OP" in o or "MULTIPLY" in o for o in ops)',
    },
    explain: {
      prompt: ['Why can `x += 1` still lose increments under multi-threading despite CPython having the GIL?', 'GIL irundhaalum multi-threading-la `x += 1` race condition yen varum?'],
      answer: ['`x += 1` compiles into multiple bytecode ops (`LOAD_GLOBAL`, `LOAD_CONST`, `BINARY_OP`, `STORE_GLOBAL`); the GIL can switch threads BETWEEN instructions, causing lost updates unless guarded by `threading.Lock`.', '`x += 1` multi bytecode steps-aa run aagum; naduvula thread switch aana update lose aagum — `Lock` venum!'],
      keyPoints: [['GIL protects CPython refcounts, NOT multi-bytecode Python invariants', 'Always use threading.Lock for shared mutation']],
    },
    mcq: {
      prompt: ['Which invocation blocks shell command injection when passing a user filename to an external binary?', 'User filename-a external tool-ku anupumbodhu injection-a block panradhu edhu?'],
      snippet: 'user_file = "report.csv; rm -rf /"',
      options: [['`subprocess.run(["wc", "-l", user_file], shell=False)`', '`subprocess.run([tool, arg], shell=False)` (list argv)'], ['`subprocess.run(f"wc -l {user_file}", shell=True)`', '`shell=True` f-string']],
      answer: 0,
      explanation: ['Passing an argument list with `shell=False` passes `user_file` as a literal OS argv string with zero shell parsing!', 'List argv + `shell=False` `; rm` execute panna vidama literal filename string-aa anuppum!'],
    },
    codeChallenge: {
      prompt: ['Create `StructuredJsonFormatter(logging.Formatter)` emitting JSON with keys `"level"`, `"logger"`, `"message"`, AND `has_binary_bytecode(fn) -> bool` returning `True` if `dis.get_instructions(fn)` contains any instruction whose `.opname` starts with `"BINARY"` or `"STORE"`.', '`StructuredJsonFormatter` + `dis.get_instructions` analyzer ezhudhunga.'],
      starter: 'import dis, json, logging\n\nclass StructuredJsonFormatter(logging.Formatter):\n    pass\n\ndef has_binary_bytecode(fn) -> bool:\n    pass\n',
      solution: 'import dis, json, logging\n\nclass StructuredJsonFormatter(logging.Formatter):\n    def format(self, record: logging.LogRecord) -> str:\n        return json.dumps({\n            "level": record.levelname,\n            "logger": record.name,\n            "message": record.getMessage(),\n        })\n\ndef has_binary_bytecode(fn) -> bool:\n    return any(i.opname.startswith(("BINARY", "STORE")) for i in dis.get_instructions(fn))\n',
      visibleTests: 'fmt = StructuredJsonFormatter()\nrec = logging.LogRecord("kadai", logging.ERROR, "a.py", 1, "Failed %s", ("db",), None)\nout = json.loads(fmt.format(rec))\nassert out == {"level": "ERROR", "logger": "kadai", "message": "Failed db"}',
      hiddenTests: 'def sample(a): b = a + 1; return b\nassert has_binary_bytecode(sample) is True',
      astRules: { required: ['ClassDef', 'FunctionDef', 'Import:dis', 'Import:logging'] },
    },
    fsrs: { front: ['Does CPython\'s GIL make `counter += 1` across two Python threads thread-safe?', 'GIL irukradhaala 2 threads-la `counter += 1` safe-aa?'], back: ['No! `+=` spans multiple bytecode ops so threads can interleave mid-update; protect shared mutable state with `threading.Lock`.', 'Illa! Multi-bytecode instruction switch aagum — `threading.Lock` podunga.'] },
    notYet: ['Return `json.dumps({"level": record.levelname, "logger": record.name, "message": record.getMessage()})` in `format()`, and check `dis.get_instructions(fn)`!', '`record.levelname`, `record.name`, `record.getMessage()` + `dis.get_instructions` verify pannunga.'],
  }),
];

export const P1_MASTERY_DEEP_NODES: Record<string, ConceptNode> = Object.fromEntries(
  specs.map((node) => [node.id, node])
);
