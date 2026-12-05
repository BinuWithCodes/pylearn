import type { PySimDef } from '../sim-types';

export const p1SimHashMaps: PySimDef = {
  id: 'p1-sim-hash-maps',
  conceptId: 'p1-hash-maps',
  engine: 'price-tag-hash',
  title: {
    en: 'PriceTag: Hash Tables & Collisions',
    ta: 'PriceTag: Hash Tables matrum Collisions',
  },
  subtitle: {
    en: 'See how dicts jump directly to data in O(1) time using hash buckets',
    ta: 'Dictionary epdi O(1) time-la direct-aa data-va bucket moolama kandupidiikudhu',
  },
  initialMode: 'watch',
  code: [
    'price_tag = {',
    '    "rice": 55,',
    '    "dal": 120,',
    '    "oil": 140,',
    '    "tea": 45,',
    '}',
    '# hash("rice") % 8 -> bucket index',
    'print(price_tag["dal"])',
  ].join('\n'),
  kadaiAnalogy: {
    en: 'Instead of searching every shelf from start to finish, you compute a barcode number and go straight to that numbered drawer.',
    ta: 'Ella shelf-ayum thedaama, barcode number paathu direct-aa andha locker drawer-ku pora maadhiri!',
  },
  poke: {
    variations: [
      {
        id: 'dict-lookup',
        label: {
          en: 'Lookup: price_tag["oil"]',
          ta: 'Lookup: price_tag["oil"]',
        },
        codeSnippet: 'price = price_tag["oil"]',
        explanation: {
          en: 'Calculates hash("oil") % 8 -> jumps straight to bucket 3 in O(1) time!',
          ta: 'hash("oil") % 8 panni direct-aa bucket 3 ku instant-aa jump pannudhu!',
        },
      },
      {
        id: 'set-dedupe',
        label: {
          en: 'Set Deduplication',
          ta: 'Set Deduplication',
        },
        codeSnippet: 'unique_items = set(["rice", "dal", "rice", "tea"])',
        explanation: {
          en: 'A set uses the same hash table buckets; duplicates hit the same bucket and are skipped!',
          ta: 'Set-um hash table dhaan use pannudhu. Orey item thirumba vantha bucket-la duplicate add aagaadhu.',
        },
      },
    ],
  },
  evidenceLockerEntry: 'Inspected hash table bucket internals, collision mechanisms, and set uniqueness guarantees.',
};
