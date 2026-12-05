import type { BilingualString } from '../../i18n/types';

export interface ExceptionMeta {
  errorType: string;
  headline: BilingualString;
  explanation: BilingualString;
  analogy: BilingualString;
  fixSuggestion: BilingualString;
  pictorialCue: string;
}

export const EXCEPTION_CATALOG: Record<string, ExceptionMeta> = {
  SyntaxError: {
    errorType: 'SyntaxError',
    headline: {
      en: 'Not yet — Python ran into a grammar issue before running your code.',
      ta: 'Innum konjam thaan — Python code-a start pandrathukku munnaadiye oru grammar mistake irukku.',
    },
    explanation: {
      en: 'Python could not parse your code. Usually a missing colon (:), unmatched parenthesis, or unexpected symbol.',
      ta: 'Python-ku intha code structure puriyala. Mostly colon (:), bracket close aagala, illana extra symbol irukkalaam.',
    },
    analogy: {
      en: 'Like a cooking recipe that says "Add spoon 2 salt" instead of "Add 2 spoons of salt" — the chef cannot begin.',
      ta: 'Recipe book-la "2 spoon uppu" nu sollaama "uppu spoon 2" nu eluthina maathiri — chef start panna mudiyaathu.',
    },
    fixSuggestion: {
      en: 'Look at the line indicated and the line directly above it for missing colons, quotes, or brackets.',
      ta: 'Kaatura line-layum athukku mela irukka line-layum colon, quotes, illana brackets sariyaa irukkaa nu paaru.',
    },
    pictorialCue: 'def calculate() ➔ MISSING ":" ➔ def calculate():',
  },

  IndentationError: {
    errorType: 'IndentationError',
    headline: {
      en: 'Not yet — Python requires consistent spacing for code blocks.',
      ta: 'Innum konjam thaan — Python-la code blocks-ku spacing (indentation) romba mukkiyam.',
    },
    explanation: {
      en: 'The indentation level on this line does not match the block it belongs to (standard is 4 spaces).',
      ta: 'Intha line-oda spacing athu irukka vendiya block-oda align aagala (standard 4 spaces).',
    },
    analogy: {
      en: 'Like shelves in Kadai: items on the top shelf must not spill into the middle shelf unaligned.',
      ta: 'Kadai shelf maathiri: shelf level sariyaa illana items keela vizhunthudum.',
    },
    fixSuggestion: {
      en: 'Align the line using 4 spaces or Tab so it matches the surrounding block.',
      ta: '4 spaces or Tab use panni surrounding code block-oda align pannunga.',
    },
    pictorialCue: '[    ] 4 Spaces per block level',
  },

  NameError: {
    errorType: 'NameError',
    headline: {
      en: 'Not yet — Python encountered a name that has not been defined yet.',
      ta: 'Innum konjam thaan — Intha variable or function name-a Python innum define pannala.',
    },
    explanation: {
      en: 'You are using a variable or function name that Python does not recognize in the current scope.',
      ta: 'Current scope-la intha name illai. Spelling mistake or assign panrathukku munnaadiye call panreenga.',
    },
    analogy: {
      en: 'Like a Kadai customer asking for "filter_kaapi" when the shop price tag only lists "filter_coffee".',
      ta: 'Kadai-la "filter_coffee" nu label irukku, customer "filter_kaapi" nu keta cashier-ku puriyala.',
    },
    fixSuggestion: {
      en: 'Check for typos in the name, or make sure you defined or imported it before using it.',
      ta: 'Spelling mistake irukkaa nu check pannunga, illana athukku munnaadi define aayirukkaa nu paaru.',
    },
    pictorialCue: 'Name: [ item_name ] ➔ Not in memory scope { x: 10, y: 20 }',
  },

  TypeError: {
    errorType: 'TypeError',
    headline: {
      en: 'Not yet — An operation was attempted on an incompatible data type.',
      ta: 'Innum konjam thaan — Intha operation-ku porunthaatha data type-a use panreenga.',
    },
    explanation: {
      en: 'You tried to combine, index, or call something that does not support that operation (e.g. adding text to a number).',
      ta: 'Oru data type mela panna mudiyaatha operation-a panna try panreenga (e.g. number-kooda text kooturadhu).',
    },
    analogy: {
      en: 'Like putting a price tag on a weighing scale instead of the bag of rice.',
      ta: 'Rice bag-a weigh pannaama price tag sticker-a scale mela vaikira maathiri.',
    },
    fixSuggestion: {
      en: 'Check the types of your variables with type() or convert them using str(), int(), or list().',
      ta: 'Variable type-a str() or int() vechu convert panni try pannunga.',
    },
    pictorialCue: '"100" (str) + 50 (int) ➔ ❌  |  int("100") + 50 ➔ 150 ✅',
  },

  IndexError: {
    errorType: 'IndexError',
    headline: {
      en: 'Not yet — Python tried to access a list position that does not exist.',
      ta: 'Innum konjam thaan — List-la illaadha index position-a access panna try panreenga.',
    },
    explanation: {
      en: 'The index number you requested is out of range. Remember: Python lists start at index 0 and end at len(list) - 1.',
      ta: 'List length-a vida periya index ketreenga. List eppovum 0-la start aagi (length - 1)-la mudiyum.',
    },
    analogy: {
      en: 'Like asking Kadai for item #5 when the shelf only has 3 items (slots 0, 1, 2).',
      ta: 'Kadai shelf-la 3 items thaan irukku (0, 1, 2), aana neenga 5-vathu item kekreenga.',
    },
    fixSuggestion: {
      en: 'Check the list length with len(items) and ensure your index is between 0 and len - 1.',
      ta: 'len(list) check pannunga, index 0 to len-1 kulla irukkaa nu paaru.',
    },
    pictorialCue: 'List: [0: rice, 1: dal] ➔ Requested: index [2] ➔ Out of bounds!',
  },

  KeyError: {
    errorType: 'KeyError',
    headline: {
      en: 'Not yet — The requested key is not present in the dictionary.',
      ta: 'Innum konjam thaan — Intha key dictionary-la illai.',
    },
    explanation: {
      en: 'You attempted to access dict[key], but that key does not exist in the dictionary.',
      ta: 'dict[key] access panreenga, aana andha key dict-la illa.',
    },
    analogy: {
      en: 'Like looking for "cashew" in Kadai\'s price catalog, but the ledger only lists "rice" and "dal".',
      ta: 'Kadai price ledger-la "cashew" thedureenga, aana ledger-la "rice", "dal" thaan irukku.',
    },
    fixSuggestion: {
      en: 'Verify the key spelling or use dict.get(key, default) for a safe lookup that never crashes.',
      ta: 'Spelling check pannunga, illana dict.get(key, None) use panni safe-aa access pannunga.',
    },
    pictorialCue: 'Dict keys: {"name", "price"} ➔ Requested: ["cost"] ➔ ❌',
  },

  AttributeError: {
    errorType: 'AttributeError',
    headline: {
      en: 'Not yet — This object does not have the method or property you called.',
      ta: 'Innum konjam thaan — Intha object-kitta intha method or property illai.',
    },
    explanation: {
      en: 'You called a method or attribute on an object that does not define it (e.g. calling .append() on a dict, or None.something).',
      ta: 'Object-kitta illatha method-a call panreenga (e.g. dict-la .append() panrathu, or None-kitta theduradhu).',
    },
    analogy: {
      en: 'Like asking the shopping bag to calculate tax — shopping bags hold items; the cashier calculates tax.',
      ta: 'Shopping bag-kitta tax calculate panna solra maathiri — bag items hold pannum, cashier thaan calculate pannuvaanga.',
    },
    fixSuggestion: {
      en: 'Verify the object type and check Python documentation for valid methods (e.g. lists use .append(), dicts use [key] = val).',
      ta: 'Object type-a check pannunga (list-ku .append(), dict-ku [key] = val).',
    },
    pictorialCue: 'NoneType has no attribute "get" ➔ Check if function returned None!',
  },

  ValueError: {
    errorType: 'ValueError',
    headline: {
      en: 'Not yet — The function received the right type, but an inappropriate value.',
      ta: 'Innum konjam thaan — Right type aana thappana value-a function-ku pass panreenga.',
    },
    explanation: {
      en: 'The argument type is valid (e.g. string), but its value cannot be processed (e.g. int("abc")).',
      ta: 'Argument type correct thaan, aana value thappu (e.g. int("abc") convert panna mudiyaathu).',
    },
    analogy: {
      en: 'Like pouring petrol into a diesel car: both are liquid fuels, but the engine cannot use that value.',
      ta: 'Diesel car-la petrol oothura maathiri: rendum fuel thaan, aana engine-ku porunthaathu.',
    },
    fixSuggestion: {
      en: 'Inspect the incoming value to ensure it matches what the function expects.',
      ta: 'Pass pandra value expected format-la irukkaa nu verify pannunga.',
    },
    pictorialCue: 'int("42") ➔ 42 ✅  |  int("forty_two") ➔ ValueError ❌',
  },

  ZeroDivisionError: {
    errorType: 'ZeroDivisionError',
    headline: {
      en: 'Not yet — Division or modulo by zero is mathematically undefined.',
      ta: 'Innum konjam thaan — 0-vechu divide panna mudiyaathu.',
    },
    explanation: {
      en: 'You attempted to divide a number by zero or perform modulo % 0.',
      ta: 'Oru number-a 0-la divide or modulo % panna try panreenga.',
    },
    analogy: {
      en: 'Like splitting Kadai\'s total bill among 0 customers: the math simply cannot resolve.',
      ta: 'Kadai bill-a 0 customer-ku split panna ninaikira maathiri — mudiyave mudiyathu.',
    },
    fixSuggestion: {
      en: 'Add a check before dividing: if denominator != 0: result = num / denominator.',
      ta: 'Divide panradhukku munnaadi if denominator > 0: check pottukonga.',
    },
    pictorialCue: 'total / count ➔ if count == 0 ➔ Crash! ➔ Guard with: if count > 0',
  },

  RecursionError: {
    errorType: 'RecursionError',
    headline: {
      en: 'Not yet — A recursive function called itself without reaching a base case.',
      ta: 'Innum konjam thaan — Function thannaye thirumba thirumba call panni loop aayiduchi (Base case missing).',
    },
    explanation: {
      en: 'Python reached its maximum recursion depth limit (usually 1,000 frames) because the base case was never met.',
      ta: 'Python-oda maximum call stack limit (1000 frames) reach aayiduchi. Base case reach aagala.',
    },
    analogy: {
      en: 'Like two mirrors facing each other in Kadai: the reflection goes on endlessly until the room runs out of light.',
      ta: 'Kadai-la rendu mirror ethirethira vacha endlessly reflect aagura maathiri.',
    },
    fixSuggestion: {
      en: 'Ensure your recursive function has a stopping condition (base case) that is guaranteed to be reached.',
      ta: 'Recursive function-la stop aagura base case (e.g. if n <= 1: return 1) irukkaa nu check pannunga.',
    },
    pictorialCue: 'fn() ➔ fn() ➔ fn() ➔ ... ➔ Stack Overflow! Add base case: if n == 0: return',
  },

  FileNotFoundError: {
    errorType: 'FileNotFoundError',
    headline: {
      en: 'Not yet — Python could not locate the requested file on the filesystem.',
      ta: 'Innum konjam thaan — Python-ku intha file disk-la kedaikkala.',
    },
    explanation: {
      en: 'The file path specified in open() does not exist in the working directory.',
      ta: 'open() panra file path working directory-la illai.',
    },
    analogy: {
      en: 'Like asking the inventory manager to open "orders.json", but the ledger book was never placed in that drawer.',
      ta: 'Inventory manager kitta "orders.json" book-a open panna solra, aana andha drawer-la book illa.',
    },
    fixSuggestion: {
      en: 'Check the file name and relative path, or create the file before reading it.',
      ta: 'File name spelling and path sariyaa irukkaa nu paaru.',
    },
    pictorialCue: 'open("orders.json") ➔ File does not exist in current directory',
  },

  ImportError: {
    errorType: 'ImportError',
    headline: {
      en: 'Not yet — Python could not import the requested module or object.',
      ta: 'Innum konjam thaan — Intha module or function-a Python-la import panna mudiyala.',
    },
    explanation: {
      en: 'Either the library is not installed, or the module does not contain the specific function or class you asked for.',
      ta: 'Library install aagala, illana module kulla andha specific name illai.',
    },
    analogy: {
      en: 'Like asking to stock Kadai with products from a supplier that does not exist or has closed down.',
      ta: 'Kadai-ku illa supplier kitta irunthu goods order panna ninaikira maathiri.',
    },
    fixSuggestion: {
      en: 'Check the module name spelling or verify that the package is supported in the environment.',
      ta: 'Module spelling check pannunga.',
    },
    pictorialCue: 'from kadai import non_existent ➔ ImportError',
  },
};

export const DEFAULT_EXCEPTION_META: ExceptionMeta = {
  errorType: 'RuntimeError',
  headline: {
    en: 'Not yet — An unexpected runtime condition interrupted execution.',
    ta: 'Innum konjam thaan — Code run aagumpothu oru unexpected condition vanthuduchi.',
  },
  explanation: {
    en: 'Python encountered an unhandled exception while executing this line.',
    ta: 'Code run aagumpothu Python oru unhandled exception-a paathirukku.',
  },
  analogy: {
    en: 'Like an unexpected item on Kadai\'s checkout conveyor belt that trips the scanner.',
    ta: 'Kadai checkout belt-la theriyatha item scanner-a halt pannura maathiri.',
  },
  fixSuggestion: {
    en: 'Review the line number in the raw traceback drawer below to locate the failing operation.',
    ta: 'Keela irukka raw traceback drawer-la line number paarthu fix pannunga.',
  },
  pictorialCue: 'Exception ➔ Check line number in call stack',
};

export function getExceptionInfo(errorType: string): ExceptionMeta {
  return EXCEPTION_CATALOG[errorType] ?? {
    ...DEFAULT_EXCEPTION_META,
    errorType,
  };
}
