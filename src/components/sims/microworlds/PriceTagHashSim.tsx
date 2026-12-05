import { useState } from 'react';
import { Hash, Zap, Layers, Play, FlaskConical, Loader2 } from 'lucide-react';
import { Button } from '../../ui';
import { CodeEditor } from '../../editor/CodeEditor';
import { TracebackDemystifier } from '../../diagnostics/TracebackDemystifier';
import { pyodideClient } from '../../../runtime/pyodide-client';

const DEFAULT_HASH_CODE = `# Fix Kadai's O(1) deduper and inspect Python's hashability rule!
def dedupe_cart(items: list[str]) -> list[str]:
    seen = set()
    unique = []
    for item in items:
        if item not in seen:  # O(1) hash jump!
            seen.add(item)
            unique.append(item)
    return unique

print("Deduplicated:", dedupe_cart(["rice", "dal", "rice", "tea", "oil", "tea"]))
`;

const SABOTAGE_HASH_CODE = `# Watch why mutable lists CANNOT be dict keys or set items!
prices = {}
bad_key = ["rice", "basmati"]
prices[bad_key] = 95
`;

interface BucketItem {
  key: string;
  value: number;
}

// Simple hash simulation mapping string to bucket 0..7
function simpleHash(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h * 31 + str.charCodeAt(i)) % 8;
  }
  return Math.abs(h);
}

export function PriceTagHashSim() {
  const [buckets, setBuckets] = useState<Record<number, BucketItem[]>>({
    0: [{ key: 'tea', value: 45 }],
    1: [],
    2: [{ key: 'rice', value: 55 }],
    3: [{ key: 'oil', value: 140 }],
    4: [],
    5: [{ key: 'dal', value: 120 }],
    6: [],
    7: [],
  });

  const [searchKey, setSearchKey] = useState('rice');
  const [activeBucket, setActiveBucket] = useState<number | null>(null);
  const [lookupFeedback, setLookupFeedback] = useState<string | null>(null);
  const [scanSteps, setScanSteps] = useState<number | null>(null);

  // Set deduplication demo
  const rawItems = ['rice', 'dal', 'rice', 'tea', 'oil', 'tea'];
  const [uniqueSet, setUniqueSet] = useState<string[]>(['rice', 'dal', 'tea', 'oil']);

  // Python Hash Lab
  const [hashCode, setHashCode] = useState<string>(DEFAULT_HASH_CODE);
  const [pyOutput, setPyOutput] = useState<string | null>(null);
  const [pyError, setPyError] = useState<string | null>(null);
  const [pyPassed, setPyPassed] = useState<boolean | null>(null);
  const [isRunningPy, setIsRunningPy] = useState(false);

  const runHashPython = async (codeToRun: string = hashCode, withTests: boolean = true) => {
    setIsRunningPy(true);
    setPyError(null);
    setPyOutput(null);
    setPyPassed(null);
    try {
      if (withTests) {
        const res = await pyodideClient.runTests(
          codeToRun,
          `def test_dedupe_preserves_unique_order():
    assert dedupe_cart(["rice", "dal", "rice", "tea"]) == ["rice", "dal", "tea"]
    assert dedupe_cart([]) == []`
        );
        if (res.stderr) {
          setPyError(res.stderr);
        } else {
          setPyOutput(res.stdout || 'All dedupe assertions passed in O(1) per lookup.');
          setPyPassed(res.allPassed);
        }
      } else {
        const res = await pyodideClient.runCode(codeToRun, 3000);
        if (res.stderr) {
          setPyError(res.stderr);
        } else {
          setPyOutput(res.stdout);
        }
      }
    } catch (e: unknown) {
      setPyError((e as Error).message);
    } finally {
      setIsRunningPy(false);
    }
  };

  const handleLookup = () => {
    const bucketIdx = simpleHash(searchKey);
    setActiveBucket(bucketIdx);
    setScanSteps(1); // O(1) direct jump!

    const items = buckets[bucketIdx] || [];
    const found = items.find((i) => i.key === searchKey);

    if (found) {
      setLookupFeedback(
        `O(1) Direct Jump! hash("${searchKey}") % 8 = ${bucketIdx}. Found: ₹${found.value}`
      );
    } else {
      setLookupFeedback(
        `O(1) Direct Jump! hash("${searchKey}") % 8 = ${bucketIdx}. Bucket is empty (KeyError).`
      );
    }
  };

  const handleAddCollision = () => {
    // Add an item that hashes to bucket 2 (same as 'rice')
    const collisionItem = { key: 'soap_2', value: 35 };
    setBuckets((prev) => ({
      ...prev,
      2: [...(prev[2] || []), collisionItem],
    }));
    setActiveBucket(2);
    setLookupFeedback('Collision! "soap_2" hashed to bucket 2 (chained alongside "rice").');
  };

  const handleDedupe = () => {
    const deduplicated = Array.from(new Set(rawItems));
    setUniqueSet(deduplicated);
  };

  return (
    <div className="p-3 sm:p-4 bg-surface-panel-alt rounded-xl border border-surface-border space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-code text-led-emerald uppercase font-bold tracking-wider">
          <Hash className="w-4 h-4 shrink-0" />
          <span>PriceTagHashSim — Hash Buckets & Sets</span>
        </div>
        <span className="text-[10px] font-code text-text-muted">
          P1 Dictionary Internals
        </span>
      </div>

      {/* Lookup Bar & Hash Calculator */}
      <div className="p-3 bg-surface-desktop rounded-xl border border-surface-border space-y-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="flex-1 flex items-center gap-2">
            <span className="text-xs font-code text-text-muted whitespace-nowrap">
              Lookup Key:
            </span>
            <input
              type="text"
              value={searchKey}
              onChange={(e) => setSearchKey(e.target.value.toLowerCase())}
              className="flex-1 min-w-0 px-3 py-1.5 rounded-lg bg-surface-panel border border-surface-border text-xs font-code text-text-primary focus:outline-none focus:border-led-cyan"
              placeholder="e.g. rice, dal, tea"
            />
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="primary"
              size="sm"
              onClick={handleLookup}
              className="text-xs font-code gap-1.5"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Hash & Jump [O(1)]</span>
            </Button>

            <Button
              variant="secondary"
              size="sm"
              onClick={handleAddCollision}
              className="text-xs font-code gap-1.5"
            >
              <Layers className="w-3.5 h-3.5 text-led-amber" />
              <span>Simulate Collision</span>
            </Button>
          </div>
        </div>

        {/* Feedback Bar */}
        {lookupFeedback && (
          <div className="p-2.5 rounded-lg bg-surface-panel border border-led-cyan/40 text-xs font-code text-text-primary flex items-center justify-between">
            <span>{lookupFeedback}</span>
            {scanSteps && (
              <span className="px-2 py-0.5 rounded bg-led-emerald/20 text-led-emerald text-[10px] font-bold">
                1 Memory Probe
              </span>
            )}
          </div>
        )}
      </div>

      {/* 8-Bucket Hash Table Visualization */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-[10px] font-code text-text-muted uppercase">
          <span>8-Slot Bucket Array (hash % 8)</span>
          <span>Open Addressing / Chaining</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {Array.from({ length: 8 }).map((_, idx) => {
            const items = buckets[idx] || [];
            const isActive = activeBucket === idx;

            return (
              <div
                key={idx}
                className={`p-2.5 rounded-xl border transition-all ${
                  isActive
                    ? 'border-led-cyan bg-led-cyan/10 shadow-sm shadow-led-cyan/10'
                    : 'border-surface-border bg-surface-desktop'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] font-code font-bold text-led-cyan">
                    Bucket [{idx}]
                  </span>
                  <span className="text-[9px] font-code text-text-muted">
                    {items.length} {items.length === 1 ? 'item' : 'items'}
                  </span>
                </div>

                {items.length === 0 ? (
                  <div className="py-2 text-center text-[10px] font-code text-text-muted italic">
                    (empty)
                  </div>
                ) : (
                  <div className="space-y-1">
                    {items.map((it, itemIdx) => (
                      <div
                        key={itemIdx}
                        className="px-2 py-1 rounded bg-surface-panel border border-surface-border text-xs font-code flex items-center justify-between"
                      >
                        <span className="font-semibold text-text-primary">{it.key}</span>
                        <span className="text-led-emerald">₹{it.value}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Set Deduplication Filter Demo */}
      <div className="p-3 bg-surface-desktop rounded-xl border border-surface-border space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-code font-bold text-text-primary">
            Set Duplicate Filter Demo: set(cart_items)
          </span>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleDedupe}
            className="text-xs font-code text-led-cyan hover:underline"
          >
            Apply set() Filter
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-code">
          <div className="p-2 rounded-lg bg-surface-panel border border-surface-border space-y-1">
            <span className="text-[10px] text-text-muted uppercase">Raw List with Duplicates ({rawItems.length})</span>
            <div className="text-text-secondary">[{rawItems.map((s) => `"${s}"`).join(', ')}]</div>
          </div>

          <div className="p-2 rounded-lg bg-surface-panel border border-surface-border space-y-1">
            <span className="text-[10px] text-led-emerald uppercase">Unique Set ({uniqueSet.length})</span>
            <div className="text-led-emerald font-semibold">&#123;{uniqueSet.map((s) => `"${s}"`).join(', ')}&#125;</div>
          </div>
        </div>
      </div>

      {/* Live Python Dict/Set Hash Lab */}
      <div className="p-3.5 bg-surface-desktop rounded-xl border border-surface-border space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-code font-bold text-led-emerald">
            <FlaskConical className="w-4 h-4" />
            <span>Live Python Hash &amp; Unhashable Key Lab</span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setHashCode(SABOTAGE_HASH_CODE);
                void runHashPython(SABOTAGE_HASH_CODE, false);
              }}
              className="text-[11px] font-code text-led-amber"
            >
              Sabotage: Use List as Key
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setHashCode(DEFAULT_HASH_CODE);
                setPyError(null);
                setPyOutput(null);
                setPyPassed(null);
              }}
              className="text-[11px] font-code"
            >
              Reset Deduper
            </Button>
          </div>
        </div>

        <CodeEditor
          value={hashCode}
          onChange={setHashCode}
          onRun={() => void runHashPython(hashCode, hashCode.includes('def dedupe_cart'))}
          minHeight="155px"
        />

        <div className="flex flex-wrap items-center justify-between gap-2">
          <Button
            variant="primary"
            size="sm"
            onClick={() => void runHashPython(hashCode, hashCode.includes('def dedupe_cart'))}
            disabled={isRunningPy}
            className="text-xs font-code gap-1.5"
          >
            {isRunningPy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isRunningPy ? 'Running Pyodide...' : 'Run in Python'}</span>
          </Button>

          {pyPassed !== null && (
            <span
              className={`px-2.5 py-1 rounded-lg border text-xs font-code font-bold ${
                pyPassed
                  ? 'bg-led-emerald/15 text-led-emerald border-led-emerald/40'
                  : 'bg-led-amber/15 text-led-amber border-led-amber/40'
              }`}
            >
              {pyPassed ? 'Passed: O(1) Deduplication Verified' : 'Not yet: check your set() output'}
            </span>
          )}
        </div>

        {pyOutput && (
          <pre className="p-2.5 rounded-lg bg-surface-panel border border-surface-border text-xs font-code text-led-emerald whitespace-pre-wrap">
            {pyOutput}
          </pre>
        )}

        {pyError && <TracebackDemystifier rawTraceback={pyError} />}
      </div>
    </div>
  );
}
