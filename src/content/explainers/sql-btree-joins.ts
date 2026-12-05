import type { ExplainerDef } from '../explainer-types';

export const sqlBtreeJoinsExplainer: ExplainerDef = {
  id: 'explainer-sql-btree-joins',
  sceneId: 'sql-btree-joins',
  title: {
    en: 'B-Tree Index vs Full Table Scan Race',
    ta: 'B-Tree Index matrum Full Table Scan Race',
  },
  subtitle: {
    en: 'Why unindexed queries crash high-traffic SQL databases in production',
    ta: 'Index illadha SQL queries yen production server-a freeze pannudhu nu paaru',
  },
  kadaiContext: {
    en: 'Searching 1,000,000 orders without an index scans every row (O(N)). With an index on customer_id, SQLite traverses the B-Tree in O(log N) — 4 steps!',
    ta: 'Index illama thedinaal 10 latcham rows-ayum pakkanum (O(N)). Index irundha B-Tree vazhiya 4 steps-la jump pannalaam (O(log N)).',
  },
  codeSnippet: [
    '-- Without index: SCAN TABLE orders (~100,000 rows)',
    'EXPLAIN QUERY PLAN SELECT * FROM orders WHERE customer_id = 42;',
    '',
    '-- Create B-Tree index',
    'CREATE INDEX idx_orders_customer ON orders(customer_id);',
    '',
    '-- With index: SEARCH TABLE orders USING INDEX idx_orders_customer',
    'EXPLAIN QUERY PLAN SELECT * FROM orders WHERE customer_id = 42;',
  ].join('\n'),
  theaterTinkerCode: [
    '# Intuition comparison: Full Scan vs B-Tree Binary Jump',
    'total_rows = 1_000_000',
    'import math',
    'btree_probes = math.ceil(math.log2(total_rows))',
    'print(f"Full Table Scan: {total_rows:,} rows read from disk")',
    'print(f"B-Tree Index Scan: {btree_probes} disk page reads!")',
  ].join('\n'),
  frames: [
    {
      id: 'frame-1-full-scan',
      scene: 'full-scan',
      title: { en: '1. Unindexed Full Table Scan', ta: '1. Index Illadha Table Scan' },
      caption: {
        en: 'The query engine must read every single disk block from row 0 to 1,000,000 to find matching customer_id records.',
        ta: 'Query engine ovvoru disk page-ayum line-aa padikkudhu. High disk I/O!',
      },
      elements: [
        { id: 'query', type: 'box', label: 'SELECT * FROM orders', sublabel: 'customer_id=42', x: 20, y: 50, status: 'warning', badge: 'SCAN' },
        { id: 'disk', type: 'cylinder', label: 'Orders Table (Disk)', sublabel: '1,000,000 rows', x: 75, y: 50, status: 'warning', badge: '100% I/O' },
      ],
      connections: [
        { id: 'c1', from: 'query', to: 'disk', label: 'Sequential Read (1,000,000 reads)', animated: true, pulseColor: 'amber' },
      ],
      whatChanged: { en: 'Read 1,000,000 rows — 450ms query latency', ta: '10 latcham row padichurukku — 450ms aachu' },
    },
    {
      id: 'frame-2-btree',
      scene: 'btree-traversal',
      title: { en: '2. Indexed B-Tree Traversal', ta: '2. B-Tree Index Jump' },
      caption: {
        en: 'With index `idx_orders_customer`, the engine navigates Root -> Branch -> Leaf in 3-4 pointer hops.',
        ta: 'Index irukardhanaala Root node -> Branch -> Leaf nu 3 steps-la direct-aa row eduthuduchu.',
      },
      elements: [
        { id: 'query', type: 'box', label: 'SELECT * FROM orders', sublabel: 'customer_id=42', x: 15, y: 50, status: 'success', badge: 'SEARCH' },
        { id: 'root', type: 'circle', label: 'B-Tree Root', sublabel: 'Page #1', x: 45, y: 25, status: 'active' },
        { id: 'leaf', type: 'circle', label: 'Leaf Node', sublabel: 'RowID: 4289', x: 70, y: 25, status: 'active', badge: 'Target' },
        { id: 'table', type: 'cylinder', label: 'Data Row', sublabel: '1 Row Read', x: 88, y: 50, status: 'success', badge: 'Instant' },
      ],
      connections: [
        { id: 'c2', from: 'query', to: 'root', label: 'Index Search', animated: true, pulseColor: 'emerald' },
        { id: 'c3', from: 'root', to: 'leaf', label: 'Pointer Jump', animated: true, pulseColor: 'emerald' },
        { id: 'c4', from: 'leaf', to: 'table', label: 'RowID Fetch', animated: true, pulseColor: 'emerald' },
      ],
      whatChanged: { en: 'Query executed in 0.8ms using 3 page probes', ta: '3 page probes-la 0.8ms-la mudinjuruchu' },
    },
  ],
};
