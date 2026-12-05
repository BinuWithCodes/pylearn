import { useState } from 'react';
import { AlertOctagon, CheckSquare, DatabaseZap, Play, Loader2, CheckCircle2 } from 'lucide-react';
import { Button } from '../ui';
import { CodeEditor } from '../editor/CodeEditor';
import { TracebackDemystifier } from '../diagnostics/TracebackDemystifier';
import { pyodideClient } from '../../runtime/pyodide-client';

const DEFAULT_HOTFIX_SQL = `-- Deploy online non-blocking index on orders(customer_id)
CREATE INDEX IF NOT EXISTS idx_orders_cust ON orders(customer_id);`;

const DEFAULT_WEBHOOK_HOTFIX = `def handle_payment_webhook(event_id: str, amount_paise: int, processed_events: set[str], ledger: list) -> str:
    if event_id in processed_events:
        return "DUPLICATE_IGNORED"
    processed_events.add(event_id)
    ledger.append({"event_id": event_id, "amount_paise": amount_paise})
    return "CHARGED"`;

interface IncidentSirenProps {
  onPostmortemPublished?: () => void;
}

export function IncidentSiren({ onPostmortemPublished }: IncidentSirenProps) {
  const [sirenId, setSirenId] = useState<'db-pool' | 'webhook-storm'>('db-pool');
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [featureFlagFlipped, setFeatureFlagFlipped] = useState(false);
  const [hotfixSql, setHotfixSql] = useState(DEFAULT_HOTFIX_SQL);
  const [webhookCode, setWebhookCode] = useState(DEFAULT_WEBHOOK_HOTFIX);
  const [hotfixDeployed, setHotfixDeployed] = useState(false);
  const [planOutput, setPlanOutput] = useState<string | null>(null);
  const [sqlError, setSqlError] = useState<string | null>(null);
  const [isRunningSql, setIsRunningSql] = useState(false);
  const [p95Ms, setP95Ms] = useState<number>(1450);

  const switchSiren = (nextId: 'db-pool' | 'webhook-storm') => {
    setSirenId(nextId);
    setStep(1);
    setFeatureFlagFlipped(false);
    setHotfixDeployed(false);
    setPlanOutput(null);
    setSqlError(null);
    setP95Ms(nextId === 'db-pool' ? 1450 : 980);
  };

  const handleRunSqlHotfix = async () => {
    setIsRunningSql(true);
    setSqlError(null);
    setPlanOutput(null);

    const b64Sql = btoa(unescape(encodeURIComponent(hotfixSql)));
    const pyScript = `
import sqlite3, base64, time

conn = sqlite3.connect(":memory:")
cur = conn.cursor()
cur.execute("CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, total_paise INTEGER)")
cur.executemany(
    "INSERT INTO orders (customer_id, total_paise) VALUES (?, ?)",
    [(i % 250, (i * 17) % 9000) for i in range(1, 2001)]
)
conn.commit()

before_plan = cur.execute("EXPLAIN QUERY PLAN SELECT * FROM orders WHERE customer_id = 42").fetchall()
user_sql = base64.b64decode("${b64Sql}").decode("utf-8")
cur.executescript(user_sql)

after_plan = cur.execute("EXPLAIN QUERY PLAN SELECT * FROM orders WHERE customer_id = 42").fetchall()
after_text = " | ".join(str(row[-1]) for row in after_plan)
using_index = "USING INDEX" in after_text.upper() or "USING COVERING INDEX" in after_text.upper()
print(f"BEFORE: {' | '.join(str(r[-1]) for r in before_plan)}")
print(f"AFTER:  {after_text}")
print("INDEX_OK=" + ("1" if using_index else "0"))
`;

    try {
      if (sirenId === 'webhook-storm') {
        const res = await pyodideClient.runTests(
          webhookCode,
          `seen = set()
ledger = []
assert handle_payment_webhook("evt_1", 50000, seen, ledger) == "CHARGED"
assert handle_payment_webhook("evt_1", 50000, seen, ledger) == "DUPLICATE_IGNORED"
assert len(ledger) == 1, "Double-charge detected during webhook retry storm!"
print("Idempotency test passed: 2 retries -> 1 charge (₹500)")`
        );
        if (res.stderr) {
          setHotfixDeployed(false);
          setSqlError(res.stderr);
        } else if (res.allPassed) {
          setHotfixDeployed(true);
          setP95Ms(18);
          setPlanOutput(res.stdout || 'Webhook retry storm neutralized with idempotency keys.');
        } else {
          setHotfixDeployed(false);
          setPlanOutput(res.visibleTests?.find((t) => !t.passed)?.message || 'Idempotency assertion failed.');
        }
        return;
      }

      const res = await pyodideClient.runCode(pyScript, 3000);
      if (res.stderr) {
        setHotfixDeployed(false);
        setSqlError(res.stderr);
        return;
      }
      setPlanOutput(res.stdout);
      const indexed = res.stdout.includes('INDEX_OK=1');
      if (indexed) {
        setHotfixDeployed(true);
        setP95Ms(12);
      } else {
        setHotfixDeployed(false);
        setP95Ms(1450);
      }
    } catch (e: unknown) {
      setHotfixDeployed(false);
      setSqlError((e as Error).message);
    } finally {
      setIsRunningSql(false);
    }
  };
  const [postmortemNotes, setPostmortemNotes] = useState(
    'Root cause: Missing database index on orders(customer_id) resulted in 100% connection pool saturation during 5,000 RPS flash sale spike. Mitigated via circuit breaker and resolved with B-Tree index.'
  );

  return (
    <div className="p-4 bg-surface-panel-alt rounded-2xl border border-led-amber/40 space-y-4 max-w-3xl mx-auto shadow-2xl">
      {/* Alert Header + Incident Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-surface-border">
        <div className="flex items-center gap-2">
          <AlertOctagon className="w-5 h-5 text-led-amber animate-pulse" />
          <div>
            <h3 className="text-sm font-bold text-text-primary">
              Incident Siren — {sirenId === 'db-pool' ? 'SEV-1 DB Index Outage' : 'SEV-1 Payment Webhook Storm'}
            </h3>
            <p className="text-xs text-text-secondary">
              {sirenId === 'db-pool'
                ? 'Diwali Rush traffic spike caused database connection pool exhaustion'
                : 'Gateway timeouts caused 3x webhook retries & duplicate customer charges'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => switchSiren('db-pool')}
            className={`px-2 py-1 rounded text-[11px] font-code border ${
              sirenId === 'db-pool'
                ? 'bg-led-amber/15 border-led-amber text-led-amber font-bold'
                : 'bg-surface-desktop border-surface-border text-text-muted'
            }`}
          >
            Siren #1: DB Pool
          </button>
          <button
            type="button"
            onClick={() => switchSiren('webhook-storm')}
            className={`px-2 py-1 rounded text-[11px] font-code border ${
              sirenId === 'webhook-storm'
                ? 'bg-led-amber/15 border-led-amber text-led-amber font-bold'
                : 'bg-surface-desktop border-surface-border text-text-muted'
            }`}
          >
            Siren #2: Webhook Storm
          </button>
          <span className="text-[10px] font-code px-2 py-0.5 rounded bg-led-amber/20 text-led-amber font-bold border border-led-amber/30">
            STEP {step} / 4
          </span>
        </div>
      </div>

      {/* Step 1: Detect */}
      {step === 1 && (
        <div className="space-y-3">
          <div className="p-3 bg-surface-desktop rounded-xl border border-surface-border space-y-1.5 font-code text-xs">
            <span className="text-led-amber font-bold">Pager Alert Received (02:14 AM IST):</span>
            <pre className="text-text-secondary">
              [CRITICAL] P95 Latency &gt; 1,400ms | DB Pool: 20/20 (SATURATED) | 5xx Rate: 42%
            </pre>
          </div>
          <div className="flex justify-end">
            <Button
              variant="primary"
              size="sm"
              onClick={() => setStep(2)}
              className="text-xs font-code"
            >
              Acknowledge & Triage (Step 2)
            </Button>
          </div>
        </div>
      )}

      {/* Step 2: Mitigate */}
      {step === 2 && (
        <div className="space-y-3">
          <div className="p-3 bg-surface-desktop rounded-xl border border-surface-border space-y-2">
            <span className="text-xs font-code font-bold text-text-primary">
              Mitigate: Enable Circuit Breaker / Rate Limit
            </span>
            <p className="text-xs text-text-secondary leading-relaxed">
              Before deploying code, flip the traffic shedding toggle to drop excess requests and restore database heartbeat.
            </p>
            <label className="flex items-center gap-2 text-xs font-code text-text-primary cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={featureFlagFlipped}
                onChange={(e) => setFeatureFlagFlipped(e.target.checked)}
                className="w-4 h-4 accent-led-cyan"
              />
              <span>Enable EMERGENCY_CIRCUIT_BREAKER in Consul / Envoy</span>
            </label>
          </div>

          <div className="flex justify-end">
            <Button
              variant="primary"
              size="sm"
              disabled={!featureFlagFlipped}
              onClick={() => setStep(3)}
              className="text-xs font-code"
            >
              Proceed to Hotfix (Step 3)
            </Button>
          </div>
        </div>
      )}

      {/* Step 3: Hotfix (Real Pyodide SQLite Execution) */}
      {step === 3 && (
        <div className="space-y-3">
          <div className="p-3 bg-surface-desktop rounded-xl border border-surface-border space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-code font-bold text-text-primary">
                <DatabaseZap className="w-4 h-4 text-led-cyan" />
                <span>Hotfix: Execute SQLite B-Tree Index Migration</span>
              </div>
              <span
                className={`text-xs font-code font-bold px-2 py-0.5 rounded border ${
                  hotfixDeployed
                    ? 'bg-led-emerald/15 text-led-emerald border-led-emerald/40'
                    : 'bg-led-amber/15 text-led-amber border-led-amber/40'
                }`}
              >
                DB P95: {p95Ms}ms {hotfixDeployed ? '(HEALTHY)' : '(TABLE SCAN)'}
              </span>
            </div>

            <p className="text-xs text-text-secondary leading-relaxed">
              {sirenId === 'db-pool' ? (
                <>
                  Run <code className="text-led-cyan font-code">CREATE INDEX</code> against the live in-memory{' '}
                  <code className="font-code">orders(customer_id)</code> table and verify{' '}
                  <code className="font-code">EXPLAIN QUERY PLAN</code> switches from <code className="font-code">SCAN</code> to{' '}
                  <code className="font-code">SEARCH USING INDEX</code>.
                </>
              ) : (
                <>
                  Patch <code className="text-led-cyan font-code">handle_payment_webhook</code> so duplicate webhook deliveries with the same{' '}
                  <code className="font-code">event_id</code> return <code className="font-code">&quot;DUPLICATE_IGNORED&quot;</code> without charging twice.
                </>
              )}
            </p>

            <CodeEditor
              value={sirenId === 'db-pool' ? hotfixSql : webhookCode}
              onChange={(val) => {
                if (sirenId === 'db-pool') setHotfixSql(val);
                else setWebhookCode(val);
                setHotfixDeployed(false);
              }}
              onRun={handleRunSqlHotfix}
              minHeight="115px"
            />

            <div className="flex flex-wrap items-center justify-between gap-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={handleRunSqlHotfix}
                disabled={isRunningSql}
                className="text-xs font-code gap-1.5"
              >
                {isRunningSql ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Play className="w-3.5 h-3.5 text-led-emerald" />
                )}
                <span>{isRunningSql ? 'Running EXPLAIN QUERY PLAN...' : 'Execute Migration in SQLite'}</span>
              </Button>

              {hotfixDeployed && (
                <span className="inline-flex items-center gap-1 text-xs font-code text-led-emerald font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Index Verified! Pool recovered</span>
                </span>
              )}
            </div>

            {planOutput && (
              <pre className="p-2.5 rounded-lg bg-surface-panel border border-surface-border font-code text-[11px] text-text-secondary whitespace-pre-wrap">
                {planOutput}
              </pre>
            )}

            {sqlError && <TracebackDemystifier rawTraceback={sqlError} />}
          </div>

          <div className="flex justify-end">
            <Button
              variant="primary"
              size="sm"
              disabled={!hotfixDeployed}
              onClick={() => setStep(4)}
              className="text-xs font-code"
            >
              Write Postmortem (Step 4)
            </Button>
          </div>
        </div>
      )}

      {/* Step 4: Blameless Postmortem */}
      {step === 4 && (
        <div className="space-y-3">
          <div className="p-3 bg-surface-desktop rounded-xl border border-surface-border space-y-2">
            <span className="text-xs font-code font-bold text-text-primary">
              Publish Blameless Postmortem
            </span>
            <textarea
              value={postmortemNotes}
              onChange={(e) => setPostmortemNotes(e.target.value)}
              rows={4}
              className="w-full p-2.5 rounded-lg bg-surface-panel border border-surface-border font-code text-xs text-text-primary focus:outline-none focus:border-led-cyan"
            />
          </div>

          <div className="flex justify-end">
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                if (onPostmortemPublished) onPostmortemPublished();
              }}
              className="text-xs font-code gap-1.5"
            >
              <CheckSquare className="w-3.5 h-3.5" />
              <span>Log Postmortem to Evidence Locker</span>
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
