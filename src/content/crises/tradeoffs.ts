import type { BilingualString } from '../../i18n/types';

export interface TradeoffOption {
  id: 'A' | 'B';
  name: BilingualString;
  pros: BilingualString;
  cons: BilingualString;
  complexityOrCost: string;
}

export interface TradeoffScenarioDef {
  id: string;
  phaseId: string;
  title: BilingualString;
  context: BilingualString;
  sliderLabel: string;
  sliderUnit: string;
  sliderMin: number;
  sliderMax: number;
  sliderDefault: number;
  recommendedOptionAtHighScale: 'A' | 'B';
  expectedReasoningKeywords: string[];
  optionA: TradeoffOption;
  optionB: TradeoffOption;
  computeMetrics: (scaleValue: number) => {
    optionALatencyMs: number;
    optionBLatencyMs: number;
    optionANote: string;
    optionBNote: string;
  };
  staffSummary: BilingualString;
}

export const TRADEOFF_SCENARIOS: TradeoffScenarioDef[] = [
  {
    id: 'rfc-pagination',
    phaseId: 'P3',
    title: {
      en: 'RFC-01: Offset (`OFFSET/LIMIT`) vs Cursor Keyset Pagination',
      ta: 'RFC-01: Offset vs Cursor Pagination for Kadai Orders',
    },
    context: {
      en: 'Kadai order history has grown rapidly. Customers paginate deep into past months while new orders arrive every second.',
      ta: 'Kadai orders table lakh-la valarudhu. Deep pages load pannumbodhu epdi fast-aa & duplicate illaama fetch panradhu?',
    },
    sliderLabel: 'Page Depth (Rows Skipped)',
    sliderUnit: 'rows',
    sliderMin: 100,
    sliderMax: 1000000,
    sliderDefault: 250000,
    recommendedOptionAtHighScale: 'B',
    expectedReasoningKeywords: ['cursor', 'index', 'o(1)', 'scan', 'offset', 'skip', 'duplicate'],
    optionA: {
      id: 'A',
      name: { en: 'Option A: `LIMIT 20 OFFSET N`', ta: 'Option A: `LIMIT 20 OFFSET N`' },
      pros: { en: 'Supports jumping straight to arbitrary page #42.', ta: 'Direct-aa page #42 jump pannalam.' },
      cons: { en: 'Database still scans & discards all N skipped rows; new inserts cause duplicate items.', ta: 'N rows scan panni waste pannum; new orders vandha duplicate rows kaattum.' },
      complexityOrCost: 'O(N) scan per deep page',
    },
    optionB: {
      id: 'B',
      name: { en: 'Option B: `WHERE id < cursor LIMIT 20`', ta: 'Option B: Keyset Cursor Pagination' },
      pros: { en: 'Uses B-Tree index seek in O(log N) regardless of depth; immune to insert drift.', ta: 'B-Tree index seek vachu constant fast speed; duplicates varadhu.' },
      cons: { en: 'No arbitrary "Jump to Page 99" button (next/prev infinite scroll only).', ta: 'Direct page number jump mudiyadhu (Next/Prev scroll only).' },
      complexityOrCost: 'O(log N) constant index seek',
    },
    computeMetrics: (rowsSkipped: number) => ({
      optionALatencyMs: Math.round(4 + rowsSkipped / 1800),
      optionBLatencyMs: 6,
      optionANote: `Scans & discards ${rowsSkipped.toLocaleString()} rows`,
      optionBNote: 'Seeks directly to cursor via B-Tree index',
    }),
    staffSummary: {
      en: 'At 250k+ rows, OFFSET degrades linearly (~140ms+ wasted table scans). Keyset Cursor stays ~6ms flat and prevents duplicate orders during live checkouts.',
      ta: '250k+ rows-la OFFSET romba slow aagum. Cursor pagination eppovum ~6ms-la B-Tree index seek pannum!',
    },
  },
  {
    id: 'rfc-webhook-queue',
    phaseId: 'P8',
    title: {
      en: 'RFC-02: Synchronous Webhook Handler vs Outbox + Idempotent Worker',
      ta: 'RFC-02: Sync Payment Handler vs Async Outbox + Idempotency',
    },
    context: {
      en: 'During Diwali flash sales, Razorpay/UPI webhooks spike and downstream PDF invoice generation takes 600ms per order.',
      ta: 'Diwali sale appo webhooks spike aagudhu; invoice PDF generation 600ms edukudhu. FastAPI workers block aagaama epdi design panradhu?',
    },
    sliderLabel: 'Webhook Burst Rate',
    sliderUnit: 'req/s',
    sliderMin: 10,
    sliderMax: 2000,
    sliderDefault: 600,
    recommendedOptionAtHighScale: 'B',
    expectedReasoningKeywords: ['queue', 'async', 'timeout', 'idempoten', 'worker', 'retry', '202'],
    optionA: {
      id: 'A',
      name: { en: 'Option A: Process PDF + DB inline inside POST', ta: 'Option A: Sync inline processing' },
      pros: { en: 'Zero extra infrastructure (no Redis/queue).', ta: 'Extra Redis/worker thevai illa.' },
      cons: { en: '600ms worker lock causes timeouts -> payment gateway retries -> double-charges.', ta: 'Workers stall aagi gateway timeout + retry storm varum.' },
      complexityOrCost: 'Ties HTTP worker for 600ms+',
    },
    optionB: {
      id: 'B',
      name: { en: 'Option B: Persist Idempotency Key + Queue Worker', ta: 'Option B: Idempotent Ack + Background Queue' },
      pros: { en: 'Returns HTTP 200/202 in ~8ms; retries deduplicated; heavy PDF runs async.', ta: '8ms-la ack kuduthu retry storm & double charge thadukkum.' },
      cons: { en: 'Requires queue monitoring & dead-letter queue (DLQ) alerts.', ta: 'Queue + DLQ monitoring setup venum.' },
      complexityOrCost: '~8ms HTTP ack + bounded worker pool',
    },
    computeMetrics: (rps: number) => ({
      optionALatencyMs: Math.round(600 + (rps > 150 ? (rps - 150) * 1.4 : 0)),
      optionBLatencyMs: 8 + Math.round(rps / 180),
      optionANote: rps > 150 ? 'Worker pool exhausted -> gateway retries!' : 'Fits in sync workers at low RPS',
      optionBNote: 'Fast DB dedup ack + smooth background drain',
    }),
    staffSummary: {
      en: 'Decoupling HTTP acknowledgment (~8ms) from 600ms PDF/notification work prevents worker exhaustion and retry storms when paired with an idempotency key.',
      ta: 'HTTP ack 8ms-la mudichitu heavy work queue-la potta gateway retry storm-a clean-aa avoid panlam.',
    },
  },
];
