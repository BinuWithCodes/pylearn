import { useState, useEffect, useCallback, useRef } from 'react';
import { Database, Play, AlertCircle, Sparkles, CheckCircle2 } from 'lucide-react';
import { Button } from '../ui';
import { pyodideClient } from '../../runtime/pyodide-client';
import type { SqliteQueryResult, QueryPlanResult } from './types';

const INITIAL_SQL_SETUP = `
import sqlite3
import json
import builtins

conn = sqlite3.connect(':memory:')
cursor = conn.cursor()
builtins._sqlite_conn = conn

# 1. Create Kadai schema
cursor.execute('''
CREATE TABLE products (
    id INTEGER PRIMARY KEY,
    sku TEXT UNIQUE,
    name TEXT NOT NULL,
    price REAL NOT NULL,
    stock INTEGER NOT NULL
);
''')

cursor.execute('''
CREATE TABLE orders (
    id INTEGER PRIMARY KEY,
    customer_id INTEGER NOT NULL,
    total_amount REAL NOT NULL,
    status TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
''')

# 2. Seed data
products_data = [
    (1, 'SKU-RICE-01', 'Ponni Boiled Rice 5kg', 280.0, 50),
    (2, 'SKU-DAL-02', 'Toor Dal 1kg', 140.0, 35),
    (3, 'SKU-OIL-03', 'Groundnut Oil 1L', 190.0, 20),
    (4, 'SKU-TEA-04', 'Filter Coffee Powder 250g', 85.0, 60),
    (5, 'SKU-SUGAR-05', 'White Sugar 1kg', 45.0, 100),
]
cursor.executemany('INSERT INTO products VALUES (?, ?, ?, ?, ?)', products_data)

# Seed orders (including multiple orders for customer 42)
orders_data = [
    (1, 42, 420.0, 'completed'),
    (2, 10, 140.0, 'completed'),
    (3, 42, 85.0, 'pending'),
    (4, 99, 560.0, 'completed'),
    (5, 42, 280.0, 'processing'),
    (6, 15, 190.0, 'cancelled'),
]
cursor.executemany('INSERT INTO orders (id, customer_id, total_amount, status) VALUES (?, ?, ?, ?)', orders_data)
conn.commit()

def _run_sql_query(query_str):
    import time
    start = time.perf_counter()
    try:
        active_conn = getattr(builtins, '_sqlite_conn', conn)
        cur = active_conn.cursor()
        cur.execute(query_str)
        is_select = query_str.strip().upper().startswith(('SELECT', 'EXPLAIN', 'PRAGMA'))
        
        if is_select:
            cols = [desc[0] for desc in cur.description] if cur.description else []
            rows = cur.fetchall()
        else:
            active_conn.commit()
            cols = ['result']
            rows = [[f'Rows affected: {cur.rowcount}']]
            
        elapsed_ms = (time.perf_counter() - start) * 1000
        return json.dumps({
            'columns': cols,
            'rows': rows,
            'rowCount': len(rows),
            'executionTimeMs': round(elapsed_ms, 2)
        })
    except Exception as e:
        return json.dumps({
            'columns': [],
            'rows': [],
            'rowCount': 0,
            'executionTimeMs': 0,
            'error': str(e)
        })

builtins._run_sql_query = _run_sql_query
`;

export function SqliteExplorer() {
  const [query, setQuery] = useState('EXPLAIN QUERY PLAN SELECT * FROM orders WHERE customer_id = 42;');
  const [result, setResult] = useState<SqliteQueryResult | null>(null);
  const [isExecuting, setIsExecuting] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const initialQueryRef = useRef(query);

  const handleExecute = useCallback(async (sql: string) => {
    setIsExecuting(true);
    try {
      const encoded = btoa(unescape(encodeURIComponent(sql)));
      const runnerCode = `import builtins, base64\nsql_text = base64.b64decode("${encoded}").decode("utf-8")\nprint(builtins._run_sql_query(sql_text))`;
      const res = await pyodideClient.runCode(runnerCode);
      const parsed: SqliteQueryResult = JSON.parse(res.stdout || '{}');

      // Check if this was an EXPLAIN QUERY PLAN
      if (sql.trim().toUpperCase().startsWith('EXPLAIN')) {
        const queryPlan: QueryPlanResult[] = parsed.rows.map((r) => {
          const detail = String(r[3] || r[r.length - 1] || '');
          const isScan = detail.includes('SCAN');
          const isIndex = detail.includes('USING INDEX') || detail.includes('SEARCH');
          return {
            selectId: Number(r[0] || 0),
            order: Number(r[1] || 0),
            from: Number(r[2] || 0),
            detail,
            isScan,
            isIndex,
          };
        });
        parsed.queryPlan = queryPlan;
      }

      setResult(parsed);
    } catch (e: unknown) {
      setResult({
        columns: [],
        rows: [],
        rowCount: 0,
        executionTimeMs: 0,
        error: (e as Error).message,
      });
    } finally {
      setIsExecuting(false);
    }
  }, []);

  // Initialize in-memory SQLite tables via Pyodide
  useEffect(() => {
    async function initDb() {
      try {
        await pyodideClient.init(['sqlite3']);
        await pyodideClient.runCode(INITIAL_SQL_SETUP);
        setIsInitialized(true);
        await handleExecute(initialQueryRef.current);
      } catch (e) {
        console.error('Failed to initialize SQLite in Pyodide:', e);
      }
    }
    initDb();
  }, [handleExecute]);

  const presetQueries = [
    {
      label: '1. EXPLAIN (Scan Table)',
      sql: 'EXPLAIN QUERY PLAN SELECT * FROM orders WHERE customer_id = 42;',
    },
    {
      label: '2. Create Index on customer_id',
      sql: 'CREATE INDEX IF NOT EXISTS idx_orders_customer ON orders(customer_id);',
    },
    {
      label: '3. EXPLAIN (Using Index)',
      sql: 'EXPLAIN QUERY PLAN SELECT * FROM orders WHERE customer_id = 42;',
    },
    {
      label: '4. View Products Catalog',
      sql: 'SELECT id, sku, name, price, stock FROM products;',
    },
  ];

  return (
    <div className="p-4 bg-surface-panel-alt rounded-xl border border-surface-border space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between pb-2 border-b border-surface-border">
        <div className="flex items-center gap-2">
          <Database className="w-4 h-4 text-led-emerald" />
          <h3 className="text-sm font-semibold text-text-primary">
            Live SQLite Explorer & EXPLAIN QUERY PLAN
          </h3>
        </div>
        <span className="text-[10px] font-code text-text-muted">
          In-Memory SQLite via Pyodide
        </span>
      </div>

      {/* Preset Query Buttons */}
      <div className="flex flex-wrap gap-1.5">
        {presetQueries.map((p, idx) => (
          <button
            key={idx}
            onClick={() => {
              setQuery(p.sql);
              handleExecute(p.sql);
            }}
            className="px-2.5 py-1 rounded-lg bg-surface-desktop border border-surface-border text-xs font-code text-text-secondary hover:text-text-primary hover:border-led-cyan transition-colors"
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* SQL Input Area */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[10px] font-code text-text-muted">
          <span>SQL Query</span>
          <span>SQLite 3.x (WASM)</span>
        </div>
        <textarea
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          rows={3}
          className="w-full p-2.5 rounded-lg bg-surface-desktop border border-surface-border font-code text-xs text-text-primary focus:outline-none focus:border-led-cyan"
        />
        <div className="flex justify-end">
          <Button
            variant="primary"
            size="sm"
            onClick={() => handleExecute(query)}
            disabled={isExecuting || !isInitialized}
            className="text-xs font-code gap-1.5"
          >
            <Play className="w-3.5 h-3.5" />
            <span>{isExecuting ? 'Running Query...' : 'Execute SQL'}</span>
          </Button>
        </div>
      </div>

      {/* Query Plan Badge / Educational Callout */}
      {result?.queryPlan && result.queryPlan.length > 0 && (
        <div className="space-y-2">
          {result.queryPlan.map((plan, idx) => (
            <div
              key={idx}
              className={`p-3 rounded-lg border text-xs font-code flex items-start gap-2.5 ${
                plan.isScan
                  ? 'bg-led-amber/10 border-led-amber/40 text-text-primary'
                  : plan.isIndex
                  ? 'bg-led-emerald/10 border-led-emerald/40 text-led-emerald'
                  : 'bg-surface-desktop border-surface-border text-text-primary'
              }`}
            >
              {plan.isScan ? (
                <AlertCircle className="w-4 h-4 text-led-amber shrink-0 mt-0.5" />
              ) : plan.isIndex ? (
                <CheckCircle2 className="w-4 h-4 text-led-emerald shrink-0 mt-0.5" />
              ) : (
                <Sparkles className="w-4 h-4 text-led-cyan shrink-0 mt-0.5" />
              )}
              <div className="space-y-0.5">
                <div className="font-bold">
                  {plan.isScan ? 'SCAN TABLE (O(N) Sequential Disk Read!)' : plan.isIndex ? 'SEARCH TABLE USING INDEX (O(log N) B-Tree Jump!)' : 'Query Plan'}
                </div>
                <div className="text-[11px] opacity-80">{plan.detail}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Result Error Alert (Zero-Shame Amber) */}
      {result?.error && (
        <div className="p-3 rounded-lg bg-led-amber/10 border border-led-amber/40 text-xs font-code text-led-amber">
          Not yet — SQL syntax or schema check: {result.error}
        </div>
      )}

      {/* Query Results Table */}
      {result && !result.error && (
        <div className="p-3 bg-surface-desktop rounded-xl border border-surface-border space-y-2 overflow-x-auto">
          <div className="flex items-center justify-between text-[10px] font-code text-text-muted">
            <span>
              Returned {result.rowCount} rows in {result.executionTimeMs}ms
            </span>
          </div>

          <table className="w-full text-left text-xs font-code">
            <thead>
              <tr className="border-b border-surface-border text-text-muted">
                {result.columns.map((col, idx) => (
                  <th key={idx} className="pb-2 pr-4 font-semibold text-led-cyan">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {result.rows.map((row, rowIdx) => (
                <tr key={rowIdx} className="border-b border-surface-border/50 hover:bg-surface-panel/40">
                  {row.map((cell, cellIdx) => (
                    <td key={cellIdx} className="py-1.5 pr-4 text-text-primary">
                      {String(cell ?? 'NULL')}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
