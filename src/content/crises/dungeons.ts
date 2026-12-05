import type { BilingualString } from '../../i18n/types';

export interface DebuggingDungeonDef {
  id: string;
  title: BilingualString;
  symptomReport: BilingualString;
  brokenCode: string;
  reproductionInput: string;
  fixExplanation: BilingualString;
  verificationCode: string;
}

export const DEBUGGING_DUNGEONS: DebuggingDungeonDef[] = [
  {
    id: 'dungeon-1-mutable-state',
    title: {
      en: 'The Mystery of the Mutating Inventory',
      ta: 'Thideerena Maariyadhu Inventory List',
    },
    symptomReport: {
      en: 'When calling apply_discount(item, price_list), the original global price list gets mutated! Subsequent customers receive double discounts.',
      ta: 'apply_discount call pannumbodhu original price list-ey maaridudhu. Adutha customer-ku double discount pogudhu!',
    },
    brokenCode: [
      'def apply_discount(items, discount_rate):',
      '    # Bug: Modifies the caller-passed list in place!',
      '    for i in range(len(items)):',
      '        items[i] = round(items[i] * (1 - discount_rate), 2)',
      '    return items',
    ].join('\n'),
    reproductionInput: 'prices = [100.0, 200.0]\napply_discount(prices, 0.1)\nprint("Original prices mutated:", prices)',
    fixExplanation: {
      en: 'Do not mutate the passed argument in place. Return a new list comprehension: `[round(p * (1 - discount_rate), 2) for p in items]`.',
      ta: 'Veliya irundha list-a mutate panna koodadhu. Pudhu list comprehension return pannanum.',
    },
    verificationCode: [
      'prices = [100.0, 200.0]',
      'res = apply_discount(prices, 0.1)',
      'assert prices == [100.0, 200.0], "Original list must remain untouched"',
      'assert res == [90.0, 180.0], "Discounted list must match expected"',
    ].join('\n'),
  },
  {
    id: 'dungeon-2-shallow-copy',
    title: {
      en: 'Shallow Copy Trap on Nested Carts',
      ta: 'Shallow Copy Trap — Nested Cart Corruption',
    },
    symptomReport: {
      en: 'Karthik cloned a template cart using `list.copy()`, yet editing promo quantities inside the cloned cart still alters the master template!',
      ta: '`list.copy()` panna kooda nested dictionary prices change aagudhu! Deepcopy thevai.',
    },
    brokenCode: [
      'def clone_and_apply_promo(template_cart):',
      '    # Bug: Shallow copy shares inner dicts!',
      '    new_cart = template_cart.copy()',
      '    new_cart[0]["price"] = 0',
      '    return new_cart',
    ].join('\n'),
    reproductionInput: 'master = [{"sku": "tea", "price": 45}]\npromo = clone_and_apply_promo(master)\nprint(master)',
    fixExplanation: {
      en: 'Use `import copy; copy.deepcopy(template_cart)` so nested dictionaries get independent heap copies.',
      ta: 'Nested objects-ku `copy.deepcopy()` use panna thaan master template safe-aa irukkum.',
    },
    verificationCode: [
      'master = [{"sku": "tea", "price": 45}]',
      'promo = clone_and_apply_promo(master)',
      'assert promo[0]["price"] == 0',
      'assert master[0]["price"] == 45, "Master template must NOT mutate!"',
    ].join('\n'),
  },
  {
    id: 'dungeon-3-header-case',
    title: {
      en: 'Case-Sensitive HTTP Header Drop',
      ta: 'Case-Sensitive Header Drop (P2 Dungeon)',
    },
    symptomReport: {
      en: 'Requests from curl and iOS send `"authorization": "Bearer ..."` in lowercase, causing our auth parser expecting `"Authorization"` to return 401!',
      ta: 'HTTP/2 headers lowercase-la varumbodhu auth check fail aagudhu!',
    },
    brokenCode: [
      'def extract_bearer(headers: dict) -> str:',
      '    # Bug: Assumes exact capitalized key "Authorization"',
      '    auth = headers.get("Authorization", "")',
      '    return auth.replace("Bearer ", "") if auth else ""',
    ].join('\n'),
    reproductionInput: 'print(extract_bearer({"authorization": "Bearer tok_123"}))',
    fixExplanation: {
      en: 'Per RFC 9110, normalize all header keys via `{k.lower(): v for k, v in headers.items()}` before lookup.',
      ta: 'Ella header keys-ayum `.lower()` panni lookup pannunga.',
    },
    verificationCode: [
      'assert extract_bearer({"Authorization": "Bearer abc"}) == "abc"',
      'assert extract_bearer({"authorization": "Bearer xyz"}) == "xyz"',
      'assert extract_bearer({"AUTHORIZATION": "Bearer cap"}) == "cap"',
    ].join('\n'),
  },
  {
    id: 'dungeon-4-422-validation',
    title: {
      en: '422 Unprocessable Entity — Pydantic Alias & Default Bug',
      ta: '422 Unprocessable Entity Fix (P3 Dungeon)',
    },
    symptomReport: {
      en: 'Customers submitting `{"sku": "coffee"}` without an optional `note` get HTTP 422 because `OrderPayload.note` was declared without `= None`.',
      ta: 'Optional field `note` illama anupuna HTTP 422 varuthu! Proper Optional default kudunga.',
    },
    brokenCode: [
      'from pydantic import BaseModel, Field',
      '',
      'class OrderPayload(BaseModel):',
      '    sku: str = Field(min_length=2)',
      '    qty: int = Field(ge=1)',
      '    # Bug: Required str blocks payloads that omit note!',
      '    note: str',
    ].join('\n'),
    reproductionInput: 'OrderPayload(sku="coffee", qty=1)',
    fixExplanation: {
      en: 'Give optional fields an explicit union & default: `note: str | None = None`.',
      ta: '`note: str | None = None` kudutha field optional aagidum.',
    },
    verificationCode: [
      'p1 = OrderPayload(sku="coffee", qty=2)',
      'assert p1.note is None',
      'p2 = OrderPayload(sku="coffee", qty=2, note="Leave at gate")',
      'assert p2.note == "Leave at gate"',
    ].join('\n'),
  },
];
