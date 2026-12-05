import type { BilingualString } from '../../i18n/types';

export interface ArchaeologyMissionDef {
  id: string;
  phaseId: string;
  fileName: string;
  title: BilingualString;
  contextBrief: BilingualString;
  legacyCode: string;
  characterizationTests: string;
  refactorHiddenTests: string;
  refactorRules: {
    forbiddenPatterns: { pattern: string; reason: BilingualString }[];
    requiredAstNodes: string[];
  };
  cleanReferenceCode: string;
}

export const ARCHAEOLOGY_MISSIONS: ArchaeologyMissionDef[] = [
  {
    id: 'arch-legacy-pricing',
    phaseId: 'P1',
    fileName: 'kadai/legacy_pricing.py',
    title: {
      en: 'Legacy Discount Script (`global` State & Magic Flags)',
      ta: 'Legacy Discount Script — Global State Clean Refactor',
    },
    contextBrief: {
      en: 'An early script mutates a global `CACHE` dict, uses cryptic names (`d`, `f`), and mixes tax/discount rules. First run characterization tests to pin current behavior, then refactor cleanly with pure functions & type hints.',
      ta: 'Pazhaiya script global `CACHE` mutate pannudhu & cryptic names irukku. First current behavior lock pannitu, apram pure typed Python-aa clean refactor pannunga!',
    },
    legacyCode: [
      'CACHE = {"last": 0}',
      '',
      'def calc(p, q, t="none", vip=False):',
      '    # Messy legacy pricing',
      '    x = p * q',
      '    if t == "FEST10":',
      '        x = x * 0.9',
      '    elif t == "BULK20":',
      '        if q >= 5:',
      '            x = x * 0.8',
      '    if vip:',
      '        x = x - 25 if x > 100 else x',
      '    CACHE["last"] = round(x, 2)',
      '    return CACHE["last"]',
    ].join('\n'),
    characterizationTests: [
      'assert calc(100, 2, "FEST10", False) == 180.0',
      'assert calc(50, 5, "BULK20", False) == 200.0',
      'assert calc(50, 2, "BULK20", False) == 100.0',
      'assert calc(100, 2, "none", True) == 175.0',
      'assert calc(40, 2, "none", True) == 80.0',
    ].join('\n'),
    refactorHiddenTests: [
      'assert calc(100, 2, "FEST10", False) == 180.0',
      'assert calc(50, 5, "BULK20", True) == 175.0',
      'assert calc(30, 1, "none", True) == 30.0',
      'assert calc(0, 5, "FEST10", False) == 0.0',
    ].join('\n'),
    refactorRules: {
      forbiddenPatterns: [
        {
          pattern: 'CACHE',
          reason: {
            en: 'Remove hidden global mutable state `CACHE` from `calc` so concurrent requests cannot race.',
            ta: '`CACHE` global state-a remove pannunga — pure function-aa maathunga!',
          },
        },
      ],
      requiredAstNodes: ['FunctionDef', 'Return'],
    },
    cleanReferenceCode: [
      'DISCOUNT_RATES: dict[str, float] = {"FEST10": 0.9}',
      '',
      'def calc(unit_price: float, qty: int, coupon: str = "none", vip: bool = False) -> float:',
      '    subtotal = unit_price * qty',
      '    if coupon == "BULK20" and qty >= 5:',
      '        subtotal *= 0.8',
      '    elif coupon in DISCOUNT_RATES:',
      '        subtotal *= DISCOUNT_RATES[coupon]',
      '    if vip and subtotal > 100:',
      '        subtotal -= 25',
      '    return round(subtotal, 2)',
    ].join('\n'),
  },
  {
    id: 'arch-legacy-deduper',
    phaseId: 'P7',
    fileName: 'kadai/legacy_stock.py',
    title: {
      en: 'O(N²) Mutating Loop During Inventory Deduplication',
      ta: 'O(N²) Inventory Loop — Safe Refactor',
    },
    contextBrief: {
      en: 'This legacy helper checks duplicates by scanning slices (`O(N^2)`) and builds a shared mutable list. Characterize its output order first, then refactor to O(N) using a `set`.',
      ta: 'Pazhaiya code slice scan (`O(N^2)`) use pannudhu. Order preserve panni `set` vachu `O(N)`-aa clean refactor pannunga.',
    },
    legacyCode: [
      'def clean_skus(skus, out=[]):',
      '    out = []',
      '    for i in range(len(skus)):',
      '        s = skus[i].strip().upper()',
      '        if s and s not in out:',
      '            out.append(s)',
      '    return out',
    ].join('\n'),
    characterizationTests: [
      'assert clean_skus([" rice ", "DAL", "rice", "", "oil"]) == ["RICE", "DAL", "OIL"]',
      'assert clean_skus([]) == []',
    ].join('\n'),
    refactorHiddenTests: [
      'assert clean_skus(["a", "A", " b ", "b", "  "]) == ["A", "B"]',
      'assert clean_skus([f"sku_{i % 50}" for i in range(500)]) == [f"SKU_{i}" for i in range(50)]',
    ].join('\n'),
    refactorRules: {
      forbiddenPatterns: [
        {
          pattern: 'out=[]',
          reason: {
            en: 'Eliminate the misleading `out=[]` default argument signature.',
            ta: '`out=[]` mutable default signature-a remove pannunga.',
          },
        },
        {
          pattern: 'range(len(',
          reason: {
            en: 'Iterate directly over `skus` (`for raw in skus:`) and use a `set` for O(1) lookup.',
            ta: '`range(len(...))` badhila direct `for raw in skus:` + `set` use pannunga.',
          },
        },
      ],
      requiredAstNodes: ['FunctionDef', 'For'],
    },
    cleanReferenceCode: [
      'def clean_skus(skus: list[str]) -> list[str]:',
      '    seen: set[str] = set()',
      '    cleaned: list[str] = []',
      '    for raw in skus:',
      '        sku = raw.strip().upper()',
      '        if sku and sku not in seen:',
      '            seen.add(sku)',
      '            cleaned.append(sku)',
      '    return cleaned',
    ].join('\n'),
  },
];
