import type { BilingualString } from '../../i18n/types';

export interface CodeReviewPrDef {
  id: string;
  prNumber: number;
  author: string;
  title: BilingualString;
  description: BilingualString;
  diffCode: string;
  fixedDiffCode: string;
  antipatternsPresent: string[];
  expectedKeywords: string[];
  rubricAdvice: BilingualString;
}

export const CODE_REVIEW_PRS: CodeReviewPrDef[] = [
  {
    id: 'pr-104-fastapi-cart',
    prNumber: 104,
    author: 'Karthik (Tech Lead)',
    title: {
      en: 'PR #104: Add quick-checkout endpoint with default cart items',
      ta: 'PR #104: Default cart items vachu quick-checkout endpoint add panniyadhu',
    },
    description: {
      en: 'This PR adds a helper to fast-create carts for guest shoppers.',
      ta: 'Guest shoppers-ku fast-aa cart create panna indha helper method.',
    },
    diffCode: [
      '@@ -12,4 +12,6 @@',
      ' def checkout_guest(customer_id: int, items=[]):',
      '-    # Old: raise NotImplementedError',
      '+    items.append({"sku": "PROMO-GIFT", "price": 0})',
      '+    return {"customer": customer_id, "items": items}',
    ].join('\n'),
    fixedDiffCode: [
      ' def checkout_guest(customer_id: int, items: list[dict] | None = None):',
      '+    cart = list(items) if items is not None else []',
      '+    cart.append({"sku": "PROMO-GIFT", "price": 0})',
      '+    return {"customer": customer_id, "items": cart}',
    ].join('\n'),
    antipatternsPresent: ['mutable-default'],
    expectedKeywords: ['none', 'mutable', 'default', 'share', 'copy', 'list'],
    rubricAdvice: {
      en: 'Line 2 introduces a mutable default argument `items=[]`! In Python, this will retain state across multiple guest checkout invocations. Change to `items=None`.',
      ta: 'Line 2-la `items=[]` mutable default argument irukku. Ellarukum orey list share aagidum. `items=None` nu change pannanum.',
    },
  },
  {
    id: 'pr-108-raw-sql',
    prNumber: 108,
    author: 'Priya (Founder)',
    title: {
      en: 'PR #108: Search products by name using string formatting',
      ta: 'PR #108: String formatting panni products search endpoint',
    },
    description: {
      en: 'Need quick search for customer queries on the storefront.',
      ta: 'Customer thedura product-a fast-aa search panna indha code.',
    },
    diffCode: [
      '@@ -24,4 +24,4 @@',
      ' def search_products(query: str):',
      '-    # pass',
      '+    sql = f"SELECT * FROM products WHERE name LIKE \'%{query}%\'"',
      '+    return db.execute(sql)',
    ].join('\n'),
    fixedDiffCode: [
      ' def search_products(query: str):',
      '+    sql = "SELECT * FROM products WHERE name LIKE ?"',
      '+    return db.execute(sql, (f"%{query}%",)).fetchall()',
    ].join('\n'),
    antipatternsPresent: ['sql-injection'],
    expectedKeywords: ['parameter', 'placeholder', '?', 'bind', 'inject', 'format', 'f-string'],
    rubricAdvice: {
      en: 'SQL Injection Vulnerability! Never use f-strings to format user input into raw SQL queries. Use parameterized queries: `WHERE name LIKE ?` with parameters.',
      ta: 'SQL Injection issue! F-string vachu SQL query-la direct-aa user input poda koodadhu. Parameterized query `?` use pannanum.',
    },
  },
  {
    id: 'pr-112-autogen-detox',
    prNumber: 112,
    author: 'AutoGen-9000 (AI Assistant PR)',
    title: {
      en: 'PR #112: Fetch customer order summaries inside async dashboard',
      ta: 'PR #112: AI generated async dashboard endpoint (Audit Needed!)',
    },
    description: {
      en: 'Vibe-coded endpoint returned by an AI copilot. Spot EVERY production latency hazard hiding in this diff before merging!',
      ta: 'AI tool ezhudhina code! Idhula irukra production performance antipatterns ellam spot pannunga.',
    },
    diffCode: [
      '@@ -40,5 +40,8 @@',
      ' @app.get("/dashboard/orders")',
      ' async def get_dashboard(order_ids: list[int]):',
      '     summaries = []',
      '+    for oid in order_ids:',
      '+        order = db.execute("SELECT * FROM orders WHERE id = ?", (oid,)).fetchone()',
      '+        receipt = requests.get(f"https://billing.internal/receipt/{oid}", timeout=5).json()',
      '+        summaries.append({"order": order, "receipt": receipt})',
      '+    return summaries',
    ].join('\n'),
    fixedDiffCode: [
      ' @app.get("/dashboard/orders")',
      ' async def get_dashboard(order_ids: list[int]):',
      '+    orders = db.execute("SELECT * FROM orders WHERE id IN (...)", tuple(order_ids)).fetchall()',
      '+    async with httpx.AsyncClient(timeout=2.0) as client:',
      '+        receipts = await asyncio.gather(*(client.get(f"https://billing.internal/receipt/{o.id}") for o in orders))',
      '+    return [{"order": o, "receipt": r.json()} for o, r in zip(orders, receipts)]',
    ].join('\n'),
    antipatternsPresent: ['n-plus-one', 'blocking-io'],
    expectedKeywords: ['loop', 'batch', 'in', 'httpx', 'async', 'await', 'block', 'n+1'],
    rubricAdvice: {
      en: 'Two subtle AI bugs: (1) Querying inside a `for oid in order_ids` loop triggers an N+1 query storm (use `WHERE id IN (...)`), and (2) calling synchronous `requests.get()` inside `async def` blocks the entire uvicorn event loop (use `await httpx.AsyncClient.get()`).',
      ta: 'Rendu bugs irukku: loop kulla SQL query podradhu N+1 problem, apram async def kulla sync `requests.get` potta event loop freeze aagidum!',
    },
  },
  {
    id: 'pr-115-secret-leak',
    prNumber: 115,
    author: 'Rohan (Junior Dev)',
    title: {
      en: 'PR #115: Connect Razorpay webhook secret in payment config',
      ta: 'PR #115: Payment config-la Razorpay secret hardcode panniyadhu',
    },
    description: {
      en: 'Quick patch to verify Razorpay signatures before Diwali sale.',
      ta: 'Diwali sale munna payment verification add pannina PR.',
    },
    diffCode: [
      '@@ -1,4 +1,5 @@',
      ' import os',
      '+RAZORPAY_SECRET = "rzp_live_98a7bc4412secret"',
      ' def verify_sig(payload: bytes, sig: str) -> bool:',
      '+    return hmac_sha256(RAZORPAY_SECRET, payload) == sig',
    ].join('\n'),
    fixedDiffCode: [
      ' import hmac, os',
      '+RAZORPAY_SECRET = os.environ["RAZORPAY_SECRET"]',
      ' def verify_sig(payload: bytes, sig: str) -> bool:',
      '+    return hmac.compare_digest(hmac_sha256(RAZORPAY_SECRET, payload), sig)',
    ].join('\n'),
    antipatternsPresent: ['hardcoded-secret'],
    expectedKeywords: ['env', 'environ', 'secret', 'rotate', 'git', 'hmac', 'compare_digest'],
    rubricAdvice: {
      en: 'Never commit live secrets into source code (`git` history is permanent). Load via `os.environ` / `.env` (and rotate the leaked key immediately!). Also prefer `hmac.compare_digest` to prevent timing attacks.',
      ta: 'Live secret key-a Git code-la commit panna koodadhu! `os.environ` use pannunga, leak aana key-a udane rotate pannunga.',
    },
  },
  {
    id: 'pr-119-webhook-idempotency',
    prNumber: 119,
    author: 'Karthik (Tech Lead)',
    title: {
      en: 'PR #119: Process payment confirmation webhook without event dedup',
      ta: 'PR #119: Duplicate webhook retries check illama payment mark panradhu',
    },
    description: {
      en: 'Payment gateway retries webhooks at-least-once when our server responds slowly.',
      ta: 'Gateway timeout aana same webhook 2-3 times varum — idha audit pannunga.',
    },
    diffCode: [
      '@@ -18,4 +18,5 @@',
      ' @app.post("/webhooks/pay")',
      ' def on_payment(event: dict):',
      '+    ledger.credit(event["order_id"], event["amount"])',
      '+    return {"credited": True}',
    ].join('\n'),
    fixedDiffCode: [
      ' @app.post("/webhooks/pay")',
      ' def on_payment(event: dict):',
      '+    if db.seen_event(event["event_id"]):',
      '+        return {"status": "duplicate_ignored"}',
      '+    db.record_and_credit(event["event_id"], event["order_id"], event["amount"])',
      '+    return {"credited": True}',
    ].join('\n'),
    antipatternsPresent: ['missing-idempotency'],
    expectedKeywords: ['idempoten', 'duplicate', 'event_id', 'retry', 'once', 'dedup'],
    rubricAdvice: {
      en: 'Webhooks are delivered at-least-once! Without an idempotency key (`event_id` unique constraint / dedup check), gateway retries will double-credit the same order.',
      ta: 'Payment gateway retry pannumbodhu same event thirumba varum! `event_id` idempotency check illana double credit aagidum.',
    },
  },
];
