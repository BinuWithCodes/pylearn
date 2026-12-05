import type { BilingualString } from '../../i18n/types';

export interface BossBattleDef {
  id: string;
  phaseId: string;
  name: BilingualString;
  title: BilingualString;
  incidentBrief: BilingualString;
  threatActorOrCause: string;
  diagnosticWeaknessHint: BilingualString;
  starterCode: string;
  testSuiteCode: string;
  hiddenTestCode?: string;
  confidenceLap?: BilingualString;
  solutionCode: string;
  initialHp: number; // 100
  badgeRewardId: string;
  xpReward: number;
}

export const BOSS_BATTLES: BossBattleDef[] = [
  {
    id: 'boss-p0-merge-conflict',
    phaseId: 'P0',
    name: {
      en: 'The Merge Conflict Lockout',
      ta: 'The Merge Conflict Lockout (P0 Boss)',
    },
    title: {
      en: 'Crisis: Unresolved Conflict Markers Broke kadai_config.py',
      ta: 'Crisis: Git Merge Conflict-ala Kadai server boot aagama nikkuthu',
    },
    incidentBrief: {
      en: 'Priya pushed TAX_RATE=0.05 on main while Karthik pushed MAX_RETRIES=3 on a feature branch. Raw git conflict markers were committed by mistake, crashing Python startup!',
      ta: 'Priya and Karthik rendu perum orey config file-a edit pannanga. Git conflict markers (`<<<<<<<`) file-kulla maattikkichu!',
    },
    threatActorOrCause: 'Unresolved Git Conflict Markers in Config Module',
    diagnosticWeaknessHint: {
      en: 'Weakness: Parse both sides cleanly — keep tax_rate=0.05 and max_retries=3 without conflict markers.',
      ta: 'Weakness: Conflict markers-a neekitu rendu updates-ayum (tax_rate + max_retries) onna serunga.',
    },
    confidenceLap: {
      en: 'Remember how git merge markers work: remove `<<<<<<<`, `=======`, `>>>>>>>` and merge BOTH valid updates cleanly into the config dict.',
      ta: '`<<<<<<<`, `=======`, `>>>>>>>` lines-a eduthuttu rendu useful changes-ayum retain pannunga.',
    },
    starterCode: [
      'def load_resolved_config(raw_conflict_text: str) -> dict:',
      '    # Bug: Conflict markers were left unresolved; extract & return both settings cleanly',
      '    # Expected return: {"tax_rate": 0.05, "max_retries": 3}',
      '    return {"raw": raw_conflict_text}',
    ].join('\n'),
    testSuiteCode: [
      'def test_clean_merge():',
      '    sample = "<<<<<<< HEAD\\ntax_rate=0.05\\n=======\\nmax_retries=3\\n>>>>>>> feat"',
      '    cfg = load_resolved_config(sample)',
      '    assert cfg.get("tax_rate") == 0.05, "Keep tax_rate from HEAD"',
      '    assert cfg.get("max_retries") == 3, "Keep max_retries from incoming branch"',
    ].join('\n'),
    hiddenTestCode: [
      'def test_dynamic_values():',
      '    sample2 = "<<<<<<< HEAD\\ntax_rate=0.12\\n=======\\nmax_retries=5\\n>>>>>>> feat"',
      '    cfg2 = load_resolved_config(sample2)',
      '    assert cfg2.get("tax_rate") == 0.12',
      '    assert cfg2.get("max_retries") == 5',
    ].join('\n'),
    solutionCode: [
      'def load_resolved_config(raw_conflict_text: str) -> dict:',
      '    config = {}',
      '    for line in raw_conflict_text.splitlines():',
      '        s = line.strip()',
      '        if not s or s.startswith(("<<<<<<<", "=======", ">>>>>>>")):',
      '            continue',
      '        k, v = s.split("=", 1)',
      '        config[k] = float(v) if "." in v else int(v)',
      '    return config',
    ].join('\n'),
    initialHp: 100,
    badgeRewardId: 'badge-conflict-resolver',
    xpReward: 250,
  },
  {
    id: 'boss-p1-mutable-meltdown',
    phaseId: 'P1',
    name: {
      en: 'The Mutable State Meltdown',
      ta: 'The Mutable State Meltdown (P1 Boss)',
    },
    title: {
      en: 'Crisis: Shared Cart Contamination at Kadai Checkout',
      ta: 'Crisis: Checkout Cart-la Ellarudaiya Items Kalandhuduchu',
    },
    incidentBrief: {
      en: 'Priya (Founder) reports that multiple customers ordering simultaneously are seeing each others items added to their cart! Cart counts are multiplying mysteriously.',
      ta: 'Priya (Founder): "Customer cart-la vera yaro vaangina items automatic-aa serudhu! Cart items count multiply aagi panic aagiduchu."',
    },
    threatActorOrCause: 'Antipattern: Mutable Default Argument in Session Service',
    diagnosticWeaknessHint: {
      en: 'Weakness: In Python, default arguments evaluate ONCE at function definition time. Replace `cart=[]` with `cart=None`.',
      ta: 'Weakness: Python-la default arguments function define aagumbodhe create aagum. `cart=[]` eduthutu `cart=None` podu.',
    },
    starterCode: [
      'def create_customer_cart(customer_id, initial_items=[]):',
      '    # BOSS WEAKNESS: Fix the mutable default trap',
      '    initial_items.append(f"welcome_gift_{customer_id}")',
      '    return {',
      '        "customer_id": customer_id,',
      '        "items": initial_items',
      '    }',
    ].join('\n'),
    testSuiteCode: [
      'c1 = create_customer_cart(101)',
      'assert "welcome_gift_101" in c1["items"]',
      'c2 = create_customer_cart(102)',
      'assert "welcome_gift_102" in c2["items"]',
      'assert "welcome_gift_101" not in c2["items"], "Boss Still Standing: Cart 102 contaminated with Cart 101 items!"',
      'assert c1["items"] is not c2["items"], "Boss Still Standing: Both carts point to the identical heap address!"',
    ].join('\n'),
    hiddenTestCode: [
      'custom = ["rice"]',
      'c3 = create_customer_cart(103, custom)',
      'assert "rice" in c3["items"]',
    ].join('\n'),
    confidenceLap: {
      en: 'Default parameter values like `[]` are evaluated ONCE at `def` time in Python. Use `initial_items=None` and initialize `[]` inside the function.',
      ta: '`initial_items=[]` function define pannumbodhey oru thadava thaan create aagum. `None` vachu ulla pudhu list create pannunga.',
    },
    solutionCode: [
      'def create_customer_cart(customer_id, initial_items=None):',
      '    if initial_items is None:',
      '        initial_items = []',
      '    initial_items.append(f"welcome_gift_{customer_id}")',
      '    return {',
      '        "customer_id": customer_id,',
      '        "items": initial_items',
      '    }',
    ].join('\n'),
    initialHp: 100,
    badgeRewardId: 'badge-migration-survivor',
    xpReward: 350,
  },
  {
    id: 'boss-p2-timeout',
    phaseId: 'P2',
    name: {
      en: 'The Timeout Bottleneck',
      ta: 'The Timeout Bottleneck (P2 Boss)',
    },
    title: {
      en: 'Crisis: Raw HTTP Parser Blocking on Missing Content-Length & Slow Connections',
      ta: 'Crisis: HTTP Request Hang Aagi Customer Orders Drop Aagudhu',
    },
    incidentBrief: {
      en: 'Mobile clients sending lowercase headers + oversized payloads are stalling Kadai\'s raw parser! Normalize header keys and reject payloads over 1024 bytes with 413.',
      ta: 'Lowercase headers and large payloads Kadai raw HTTP server-a block pannudhu. Clean-aa parse panni 413/200 handle pannunga!',
    },
    threatActorOrCause: 'Raw HTTP Framing & Case-Sensitive Header Bug',
    diagnosticWeaknessHint: {
      en: 'Weakness: HTTP headers are case-insensitive (`key.lower()`), and oversized bodies > 1024 bytes should return HTTP 413.',
      ta: 'Weakness: HTTP header keys case-insensitive (`key.lower()`), oversized body-ku status 413 anuppanum.',
    },
    confidenceLap: {
      en: 'Split headers from body using `\\r\\n\\r\\n`, lowercase every header key, and check `len(body)` against `1024`.',
      ta: '`\\r\\n\\r\\n` vachu headers/body split panni header keys-a `.lower()` pannunga.',
    },
    starterCode: [
      'def handle_raw_http(raw_request: str) -> tuple[int, dict]:',
      '    # Bug: Splits badly, case-sensitive headers, never checks payload size limit (1024 bytes)',
      '    lines = raw_request.split("\\n")',
      '    method, path, _ = lines[0].split(" ")',
      '    headers = {}',
      '    for line in lines[1:]:',
      '        if ":" in line:',
      '            k, v = line.split(":", 1)',
      '            headers[k] = v.strip()',
      '    return 200, {"method": method, "path": path, "content_type": headers.get("Content-Type", "")}',
    ].join('\n'),
    testSuiteCode: [
      'def test_case_insensitive_headers():',
      '    req = "POST /orders HTTP/1.1\\r\\ncontent-type: application/json\\r\\n\\r\\n{\\"sku\\":\\"tea\\"}"',
      '    status, meta = handle_raw_http(req)',
      '    assert status == 200',
      '    assert meta["content_type"] == "application/json"',
      'def test_payload_too_large():',
      '    big = "POST /orders HTTP/1.1\\r\\nContent-Type: application/json\\r\\n\\r\\n" + ("x" * 1500)',
      '    status, _ = handle_raw_http(big)',
      '    assert status == 413',
    ].join('\n'),
    hiddenTestCode: [
      'def test_missing_headers_get():',
      '    req = "GET /health HTTP/1.1\\r\\nHost: kadai.in\\r\\n\\r\\n"',
      '    status, meta = handle_raw_http(req)',
      '    assert status == 200 and meta["path"] == "/health"',
    ].join('\n'),
    solutionCode: [
      'def handle_raw_http(raw_request: str) -> tuple[int, dict]:',
      '    head, _, body = raw_request.partition("\\r\\n\\r\\n")',
      '    lines = [ln.strip() for ln in head.split("\\n") if ln.strip()]',
      '    method, path, _ = lines[0].split(" ", 2)',
      '    headers = {}',
      '    for line in lines[1:]:',
      '        if ":" in line:',
      '            k, v = line.split(":", 1)',
      '            headers[k.strip().lower()] = v.strip()',
      '    if len(body.encode("utf-8")) > 1024:',
      '        return 413, {"error": "Payload Too Large"}',
      '    return 200, {"method": method, "path": path, "content_type": headers.get("content-type", "")}',
    ].join('\n'),
    initialHp: 100,
    badgeRewardId: 'badge-http-tamer',
    xpReward: 400,
  },
  {
    id: 'boss-p3-zeroday-probe',
    phaseId: 'P3',
    name: {
      en: 'ZeroDay Malformed Payload Probe',
      ta: 'ZeroDay Malformed Payload Probe (P3 Boss)',
    },
    title: {
      en: 'Crisis: ZeroDay Is Sending Negative Quantities & Oversized Strings to /orders!',
      ta: 'Crisis: ZeroDay Negative Qty & Junk Data Anuppi Orders Corrupt Pannuthu!',
    },
    incidentBrief: {
      en: 'ZeroDay sent `{"sku": "", "qty": -50}` to Kadai FastAPI and triggered negative stock refunds! Lock down the Pydantic v2 schema (`sku` min_length=2, `qty` 1..20) before launch.',
      ta: 'ZeroDay `qty: -50` anuppi refund fraud try pannudhu! Pydantic Field bounds vachu endpoint-a lock pannunga.',
    },
    threatActorOrCause: 'ZeroDay Unvalidated FastAPI JSON Payload Attack',
    diagnosticWeaknessHint: {
      en: 'Weakness: Pydantic v2 `Field(min_length=2, max_length=32)` on `sku` and `Field(ge=1, le=20)` on `qty` auto-rejects exploits with HTTP 422.',
      ta: 'Weakness: `OrderIn` Pydantic model-la `Field(min_length=2)` & `Field(ge=1, le=20)` potta HTTP 422 thaan varum.',
    },
    confidenceLap: {
      en: 'FastAPI runs Pydantic validation BEFORE calling `create_order`. Constrain both `sku` and `qty` on `OrderIn`.',
      ta: 'Route function kulla poradhukku munna `OrderIn` Pydantic model check aagum.',
    },
    starterCode: [
      'from fastapi import FastAPI',
      'from pydantic import BaseModel, Field',
      '',
      'app = FastAPI()',
      '',
      'class OrderIn(BaseModel):',
      '    # Bug: Accepts empty sku and negative qty!',
      '    sku: str',
      '    qty: int',
      '',
      '@app.post("/orders")',
      'def create_order(order: OrderIn):',
      '    return {"sku": order.sku, "qty": order.qty, "accepted": True}',
    ].join('\n'),
    testSuiteCode: [
      'import httpx',
      'async def test_zeroday_rejects_negative_qty():',
      '    async with httpx.AsyncClient(transport=httpx.ASGITransport(app=app), base_url="http://test") as client:',
      '        bad = await client.post("/orders", json={"sku": "rice", "qty": -5})',
      '        assert bad.status_code == 422, f"Expected 422 for negative qty, got {bad.status_code}"',
      '        empty_sku = await client.post("/orders", json={"sku": "", "qty": 1})',
      '        assert empty_sku.status_code == 422, "Empty SKU must return 422"',
      '        good = await client.post("/orders", json={"sku": "rice", "qty": 3})',
      '        assert good.status_code == 200 and good.json()["accepted"] is True',
    ].join('\n'),
    hiddenTestCode: [
      'import httpx',
      'async def test_zeroday_upper_bound():',
      '    async with httpx.AsyncClient(transport=httpx.ASGITransport(app=app), base_url="http://test") as client:',
      '        over = await client.post("/orders", json={"sku": "rice", "qty": 999})',
      '        assert over.status_code == 422',
    ].join('\n'),
    solutionCode: [
      'from fastapi import FastAPI',
      'from pydantic import BaseModel, Field',
      '',
      'app = FastAPI()',
      '',
      'class OrderIn(BaseModel):',
      '    sku: str = Field(min_length=2, max_length=32)',
      '    qty: int = Field(ge=1, le=20)',
      '',
      '@app.post("/orders")',
      'def create_order(order: OrderIn):',
      '    return {"sku": order.sku, "qty": order.qty, "accepted": True}',
    ].join('\n'),
    initialHp: 100,
    badgeRewardId: 'badge-zeroday-defender',
    xpReward: 450,
  },
  {
    id: 'boss-p4-double-spend',
    phaseId: 'P4',
    name: {
      en: 'The Checkout Double-Spend Race',
      ta: 'The Checkout Double-Spend Race (P4 Boss)',
    },
    title: {
      en: 'Crisis: Concurrent Checkout Double-Sold Last Filter Coffee',
      ta: 'Crisis: Rendu per orey nerathula kadaisi stock-a vaangitaanga',
    },
    incidentBrief: {
      en: 'Karthik (Tech Lead): "Two concurrent requests read stock=1 from orders.json simultaneously, and both authorized payments! We oversold inventory."',
      ta: 'Karthik (Tech Lead): "Rendu requests orey nerathula stock=1 nu read panni checkout panniduchu! Inventory minus aayiduchu."',
    },
    threatActorOrCause: 'Concurrency Race Condition: Unlocked Read-Modify-Write',
    diagnosticWeaknessHint: {
      en: 'Weakness: Concurrent writes require atomic transaction locks or check-and-decrement guards.',
      ta: 'Weakness: Concurrent checkouts-ku atomic transaction lock thevai.',
    },
    starterCode: [
      'def process_checkout(inventory, product_id, quantity):',
      '    # TODO: Implement atomic check to prevent negative inventory',
      '    current_stock = inventory.get(product_id, 0)',
      '    if current_stock >= quantity:',
      '        inventory[product_id] = current_stock - quantity',
      '        return True',
      '    return False',
    ].join('\n'),
    testSuiteCode: [
      'inv = {"coffee": 1}',
      'r1 = process_checkout(inv, "coffee", 1)',
      'assert r1 is True',
      'r2 = process_checkout(inv, "coffee", 1)',
      'assert r2 is False, "Double-spend occurred! Second checkout should fail"',
      'assert inv["coffee"] == 0, "Inventory corrupted!"',
    ].join('\n'),
    solutionCode: [
      'def process_checkout(inventory, product_id, quantity):',
      '    if inventory.get(product_id, 0) >= quantity:',
      '        inventory[product_id] -= quantity',
      '        return True',
      '    return False',
    ].join('\n'),
    initialHp: 100,
    badgeRewardId: 'badge-idempotency-guardian',
    xpReward: 500,
  },
];
