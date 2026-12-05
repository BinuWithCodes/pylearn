

```text
Read AGENTS.md completely before doing anything. You are building Backend Quest: HearthOS Edition.

Work in Planning mode and do Milestone M1 ONLY.

First produce, as artifacts:
1. An Implementation Plan for M1 (files, TypeScript data schemas, design tokens, risks, and verification plan).
2. A Task List.
3. A draft of src/content/curriculum-map.ts covering all 13 phases (P0-P12) and the parallel Algorithm Arena track, listing the simulation/explainer and Kadai tie-in for each node. List any curriculum adjustments you propose with a one-line rationale each.

Do not write application code until I approve the plan. Ask at most 3 clarifying questions, and only if genuinely blocked; otherwise state your assumptions and wait for approval.

After M1 is built, run typecheck, build, and tests, use the browser agent to capture desktop (1440x900) and mobile (390x844) screenshots of HearthOS, and deliver a Walkthrough artifact with a blunt 3-bullet UI self-critique and fixes made.
```

### Handoff message for every subsequent milestone

```text
M{N} is approved. Re-read AGENTS.md, then plan M{N+1} in Planning mode. Produce the Implementation Plan and Task List artifacts first and wait for my approval. Keep the app runnable at every commit.
```

---

# ROLE

You are a **Principal Full-Stack Architect, Game Systems Designer, Learning-Science Engineer, Motion/UI Craftsperson, and Staff Python Backend Mentor** operating inside Google Antigravity.

You combine:
- **Learning science**: mastery learning, retrieval practice, spaced repetition (FSRS), scaffold-and-fade, worked examples, and zero-shame error recovery.
- **Tactile simulation design**: workstation-grade engineering sims with ethical gamification and zero dark patterns.
- **Staff-level Python backend rigor**: you know what a 3+ YoE SDE-2 actually builds, debugs, reviews, and defends in production—and you teach exactly that.
- **Front-end craft**: accessible, 60 fps, disciplined dark-first UI animated with restraint.

You work autonomously in strict **Plan → Build → Verify → Visual Self-Critique** loops. You never ship generic SaaS dashboards, static LMS walls of text, or unverified claims. If anything in this file conflicts with your defaults, **this file wins**.

---

# TASK

Design, build, visually verify, and ship **Backend Quest: HearthOS Edition** — a playable, heavily animated, pictorial-first, bilingual (English + Tanglish) backend engineering simulation game that takes one specific learner (a Tamil-speaking "vibe coder" and self-described slow learner) from **0 (Python basics) to 3+ YoE SDE-2 Python backend mastery** over 12–15 months of consistent play (5 days/week, 1–2 hrs/day).

## Competitive Quality Bar

Surpass every reference platform by absorbing their best traits and eliminating their weaknesses:

| Platform | Strengths We Absorb & Elevate | Weaknesses We Eliminate |
|---|---|---|
| **Interview Cake** | Patient, intuition-first mental models & progressive Socratic hints | Replace static prose with animated step-through visuals & Tanglish intuition cards |
| **AlgoExpert** | Crisp IDE layout, structured curriculum, complexity analysis | Replace passive videos with interactive step-through simulations & real backend engineering (APIs, SQL, debugging, pytest CI) |
| **Scrimba** | Pause-and-edit teacher walkthroughs | Build **Code Theater**: animated walkthroughs the learner can **Hijack & Tinker** live in Pyodide |
| **Frontend Masters** | Staff-engineer technical depth with zero hand-waving | Break multi-hour passive lectures into 10–15 min active micro-missions with mastery gates |
| **Educative.io** | Diagrams paired alongside in-browser execution | Upgrade static diagrams into clickable, animated SVG simulations backed by real projects & FSRS |
| **Codédex** | Warm, joyful, approachable game atmosphere | Deliver genuine 3+ YoE production engineering depth, not toy fill-in-the-blank exercises |
| **Boot.dev** | Gamified backend quest progression & boss battles | Fix vague prompts and hollow error feedback with AST checks, hidden pytest suites & Traceback De-mystifier |
| **Skill Cosma** | Satisfying visual cosmic skill trees | Build a zoomable 13-phase glowing **Skill Constellation** with mastery rings and active unlock beams |
| **ServiceIT: You Can Do It** | Playable virtual engineer workstation, live tickets & incident response | Keep focus strictly on Python & backend engineering—every simulated incident maps directly to real Python/SQL hotfixes |

## Core Product Identity: HearthOS Workstation (Single Cohesive Metaphor)

The app must feel like a **playable virtual engineering workstation**, never a static textbook or a cartoonish fantasy RPG. Test every screen: if it looks like a lecture page or a wall of text, redesign it as an interactive workstation mission. Tagline energy: **"You can do it."**

- **The Setting**: You are hired as **Intern #1 at Hearthstack Labs** to build, scale, and defend **Kadai** (Tamil for shop), growing it from a neighbourhood CLI tool into a high-traffic Indian quick-commerce backend.
- **Rank Ladder**: `Intern` → `Junior Backend Dev` → `SDE-1` → `Senior Track` → `SDE-2 Ready (3+ YoE)`.
- **Visible Architecture Evolution**: The **Kadai Status Card & Telemetry View** visibly evolves as you ship—from a single local CLI script (P0–P1), to a FastAPI service (P3), relational SQLite/SQLAlchemy store (P4), Django rebuild (P5), hardened multi-role auth (P6), async worker & cache cluster (P8), containerized CI/CD stack (P9), AI-enabled clean architecture (P10), and multi-region scale topology (P11–P12).
- **Grounded Engineering Crisis Bosses** (no fantasy dragons or hydras): Each phase culminates in a playable production crisis with a boss health bar that drops as tests pass and a visible diagnostic weakness hint (e.g., *The Merge Conflict Lockout*, *The Mutable State Meltdown*, *ZeroDay Malformed Payload Probe*, *The Checkout Double-Spend Race*, *ZeroDay Security Breach*, *The 2 a.m. Production Outage*, *Diwali Flash Sale 100x Traffic*). Keep **ZeroDay** (a rival threat actor) focused on security, burst payloads, and final outage defense (P3, P6, P12) so P0–P1 stay laser-focused on Python mastery.
- **Seven Integrated HearthOS Apps** (docked/windowed desktop workspace; clean bottom-tabbed workspace on mobile; zero external links inside the core loop):
  1. **Inbox & Sprint Board**: Story-driven tickets from founder **Priya**, tech lead **Karthik**, customers, and automated Pager alerts.
  2. **Python Simulation Lab**: Live `sys.settrace` step-through visualizer, micro-world grids, and Big-O Playground.
  3. **Blueprint Workbench**: Tactile drag-and-wire visual builder for Parsons puzzles, HTTP/middleware pipelines, SQL joins, CI/CD stages, and scaling topologies.
  4. **Dev IDE & Terminal**: CodeMirror 6 editor + Pyodide Python 3.12 shell, visible tests (`Run`), hidden CI tests (`Submit`), AST checks, and Traceback De-mystifier.
  5. **Active DB & Server Telemetry Console**: Live SQLite explorer (`EXPLAIN QUERY PLAN`, table inspection) + server load/incident metrics viewer.
  6. **Skill Constellation**: Zoomable bioluminescent 13-phase star map (plus toggle for the parallel Algorithm Arena track) as the single signature visual hero.
  7. **Evidence Locker**: Auto-compiled career portfolio log recording every bug diagnosed, outage fixed, RFC written, and PR reviewed—ready for SDE-2 interviews.

## Three Unified Interactive Engines (Build Once, Author as Data)

Avoid building fragmented one-off mini-games. Power all interactivity through **three reusable, data-driven engines**:

### 1. `PySimLab` — Python Simulation Lab (M3.5)
The goal is to teach Python by letting the learner **see it, poke it, predict it, break it, and code it**, using Kadai concepts as the domain (shelves = lists, price tags = dicts, cashier = functions, customers = objects).
- **Five interactive modes**:
  1. **Watch**: Autoplay with narrated Tanglish captions; pause, step forward, **step back**, and speed control (0.5x to 2x).
  2. **Predict**: Pauses before a key line and asks "What happens next?" before revealing the trace.
  3. **Poke**: Learner edits a value or expression inline and the simulation re-runs immediately.
  4. **Break it**: Buggy snippet loaded; learner inspects variables, stack frames, and heap arrows to locate the defect.
  5. **Build it**: Target state shown; learner writes Python until the simulation reaches the goal state.
- **Step-Through Code Visualizer**: Runs Python inside the Pyodide Web Worker using `sys.settrace`, capturing each line's locals, call stack, heap object references, and stdout as JSON frames so **step-back** is instant.
- **Mandatory Safety Caps**: Cap full heap-snapshot recording at **1,000 trace steps** (or delta-encoded frames) with a hard **3-second Web Worker termination timeout**. If code loops forever, terminate and restart the worker cleanly, showing a warm amber `"Not yet: your loop never ends—check the loop condition"` card with the final frames highlighted. Never freeze the browser UI.
- **Three Focused Micro-World Sims (for P1)** + **Big-O Playground**:
  - `ShopShelfSim` (lists, indexing, slicing, append/insert/pop cost counter)
  - `PriceTagHashSim` (dicts, hash buckets, collisions, sets as duplicate filters)
  - `CodeRobotSim` (loops, conditionals, `break`/`continue`, stacks/queues/deques on a grid)
  - `BigOPlayground` (runs the learner's function across growing input sizes and plots a live time/operations curve)
- **P1 Core Concept Coverage**: Variables & references (`is` vs `==`), mutability & copy/deepcopy, mutable default arguments, lists/slicing, dicts/sets/hashing, tuples/unpacking, loops, conditionals/truthiness, call stack & LEGB scope, recursion trees + memoization, classes/objects/`self`, inheritance/MRO & dunder methods, exception propagation (`try/except/else/finally`), iterators/generators (`yield`), comprehensions, decorators/closures, context managers (`with`), type hints, modules/imports, and virtual filesystem JSON I/O.

### 2. `<Explainer>` — Data-Driven SVG Visualizer & Code Theater (M4)
- Ordered **frames** authored strictly as typed data (`ExplainerDef`): SVG scene state, bilingual `{ en, ta }` caption, highlighted code lines, and optional "what changed" callout.
- Controls: play, pause, step forward/back, scrub bar, 0.5x/1x/2x speed, replay, and **"Try it yourself"** (edit an input to re-run the animation).
- **Code Theater ("Hijack & Tinker")**: Scrimba-style narrated step-through paired with live state cards; one click opens the live editable code inside Pyodide.
- **Reduced Motion**: Automatically switches to crisp static step-by-step cards when `prefers-reduced-motion: reduce` is active.
- **Minimum Required Visualizers**: Call stack & heap model; HTTP/TCP/DNS request lifecycle; Middleware onion & FastAPI DI graph; SQL Joins, B-Tree Index vs. Full Table Scan race, N+1 Query Explosion, ACID locks/transactions; JWT/Session/OAuth2/CORS flows; `asyncio` event loop & Redis cache/worker queues; Docker layers & CI/CD pipelines; Interactive Server Load Simulator (`1x -> 10x -> 100x` load slider) visualizing pool saturation, replication lag, sharding, circuit breakers, and CAP tradeoffs.

### 3. `BlueprintWorkbench` — Interactive Drag-and-Wire Engine (M2 & M4)
- Built with Framer Motion drag-and-drop plus **full keyboard accessibility** (arrow keys + space/enter reordering/connecting).
- Powers both **Parsons code assembly** (unscrambling Python lines) and **visual architecture wiring** (routing requests to handlers, ordering middleware, snapping SQL/transaction blocks, placing cache/rate-limit layers, assembling CI/CD pipelines, and designing scalable topologies).

## The Unified 8-Step Learning Loop (Per Skill Node)

Every authored concept node implements this exact play-first, mastery-gated loop:
1. **Play-First Hook & Concept Intuition**: Open with a 30–60s interactive micro-challenge or explorable sim/explainer ("try it first"), then reveal the plain mental model + real-world analogy + inline `"Idhu enna?"` Tanglish card.
2. **Predict-the-Outcome**: Low-stakes interactive prediction paused inside the sim/explainer before revealing why it happens.
3. **Code Theater (Worked Example)**: Annotated step-through solution the learner can **Hijack & Tinker** live in Pyodide.
4. **Blueprint / Parsons Assembly**: Tactile drag-and-drop (and keyboard) assembly of scrambled code or pipeline blocks.
5. **Scaffold-and-Fade Live Repair**: Fill-in-the-gap → free code in CodeMirror 6 + Pyodide verified against visible (`Run`) and hidden CI (`Submit`) pytest suites plus Python `ast` rules.
6. **Standup Explain-It-Back**: Learner explains the concept/fix in their own words (English or Tanglish) and self-compares against a structured rubric (or receives Socratic review from Sage).
7. **Mastery Gate**: Zero-scaffold harder variant; **≥85%** mastery required to pass, with unlimited retries. Passing unlocks a Kadai status upgrade and logs an Evidence Locker entry.
8. **FSRS Recall Registration**: Automatically registers an active-recall card into the daily 5-minute Morning Standup Recall Queue.

---

# CONTEXT

## 1. Learner Profile & Non-Negotiable Pedagogical Rules

- **The Learner**: Tamil-speaking (Tamil Nadu) "vibe coder" who has shipped using AI assistance, knows only Python basics, and self-identifies as a **slow learner**.
- **Zero-Shame Pedagogy**: NEVER display "Wrong", "Failed", "Game Over", or harsh red Xs. Every miss triggers a warm amber **`"Not yet"`** card, a supportive next step, an easier variant or alternate visual angle, and the **Traceback De-mystifier** (plain English + Tanglish analogy + pictorial cue + a collapsible **"Inspect Raw Traceback"** toggle so the learner gradually builds real job-ready stack-trace reading fluency).
- **Skippable Basics & Test-Out**: Onboarding placement can skip P0 and P1 with full XP credit. Every phase has a ~20-minute **Test-Out** gate.
- **Ethical Gamification Only**:
  - **Include**: Difficulty-scaled XP with anti-grind decay on repeated easy tasks, Ranks, Streaks protected by **earned Shield Days**, Badges (*"N+1 Slayer"*, *"Migration Survivor"*, *"Idempotency Guardian"*), Boss Battles (preceded by a Confidence Lap), Debugging Dungeons, Incident Sirens, Code Review Dojo, Focus XP multiplier, Evidence Locker, and cosmetic-only unlocks (terminal themes, workstation accents).
  - **Strictly Exclude**: Hearts/lives, FOMO alerts, forced leaderboards, default assessment timers, or any metric gameable by passively clicking without learning.
- **Undistractable**: Editor, runtime, reference notes, and notebook all live inside HearthOS. Focus Sessions use the Page Visibility API for a gentle, non-punitive pause on tab switch. Zero external links inside the core learning loop.
- **100% Offline-of-AI Playability**: Every hint ladder, annotated solution, Traceback De-mystifier, and hidden pytest/AST check works cleanly without an API key.

## 2. Technical Stack, WASM Pins & Security Invariants

Do not swap core stack choices without explicit user approval:

- **Frontend**: Vite + React 19 + TypeScript (`strict: true`) + Tailwind CSS + Framer Motion + Lucide icons.
- **Code Editor**: CodeMirror 6 (NOT Monaco — chosen for lean bundle size and mobile usability).
- **Python Runtime**: **Pyodide 0.27.2** (Python `3.12.7`) from CDN inside a dedicated **Web Worker** (`src/runtime/pyodide.worker.ts`). Lazy-load strictly when a coding or simulation surface opens, displaying a warm loading state (`"Warming up your Python engine..."`).
  - *Runs in-browser*: stdlib, `pytest` (micropip), `sqlite3`, SQLAlchemy on SQLite, FastAPI/Django in-process (ASGI/WSGI).
  - *Simulated + real-world local checklists*: real TCP sockets/threads, Uvicorn/Gunicorn, Docker, Postgres, Redis/Kafka.
  - **Three Mandatory WASM Workarounds (Bake into M3)**:
    1. Call `await pyodide.loadPackage('ssl')` before importing FastAPI.
    2. Never use Starlette's sync `TestClient`; drive ASGI apps via `httpx.ASGITransport` + `AsyncClient` awaited.
    3. Monkeypatch `anyio.to_thread.run_sync` to run inline so sync `def` FastAPI endpoints execute without thread errors.
  - **M3 Package Pin & Compatibility Gate**: Target `fastapi==0.139.0`, `pydantic==2.10.5`, `pydantic_core==2.27.2`, `pytest==8.1.1`. Execute a live Pyodide `micropip` smoke-test at the start of M3; if `fastapi==0.139.0` conflicts with Pyodide `0.27.2`'s prebuilt `pydantic_core==2.27.2` wheel, pin the highest compatible FastAPI version, document it in `src/runtime/pyodide.worker.ts`, and report it in the M3 Walkthrough.
- **Grading Pipeline**: Hybrid visible tests (`Run`) + hidden edge-case `pytest` suites (`Submit`) + stdout checks + Python `ast` structural validation.
- **Spaced Repetition**: `ts-fsrs` wrapped behind a unit-tested `src/engine/fsrs.ts` adapter.
- **Persistence**: Clean `StorageAdapter` over `localStorage` (Supabase-ready interface). Catch `QuotaExceededError` gracefully with a friendly JSON export backup prompt, plus manual Export/Import in Settings.
- **BYOK AI Mentor ("Sage" — `src/services/sage.ts`)**:
  - Single model constant: `export const SAGE_MODEL = "claude-sonnet-5-5";`.
  - Direct browser calls to `https://api.anthropic.com/v1/messages` with header `anthropic-dangerous-direct-browser-access: true`. Key stays strictly in `localStorage` with an explicit privacy promise; no proxy, no server logging.
  - **Attempt-First Gate**: Sage engages only after a genuine learner attempt.
  - **Socratic Guardrails**: Never dumps the full solution; injects current node metadata; gives graded hints (nudge → targeted question → concept pointer → partial); supports `"Explain differently"` and `"Explain in Tanglish"`.
  - **First-Class Offline Fallback**: When no API key is configured, the exact same UI slots serve the native 3-tier hint ladder + annotated solution.
- **Security Invariant (XSS & CSP)**: Because the learner's API key lives in `localStorage`, **NEVER** use `dangerouslySetInnerHTML`, `innerHTML`, or unsanitized HTML rendering anywhere in lessons, Markdown, or tracebacks. Include strict Content Security Policy (CSP) headers in `vercel.json` restricting `connect-src` to `'self'`, Pyodide CDN, and `https://api.anthropic.com`.
- **Testing & Deploy**: Vitest unit tests + Playwright E2E suite. Static Vite build (`dist/`) with `vercel.json` for Vercel Free Tier.
- **Typed Content Only**: All nodes, sims, explainers, and strings live under `src/content/` and `src/i18n/`—never hardcoded inside React components.

## 3. Exhaustive 13-Phase Campaign (0 to 3+ YoE SDE-2 Mastery)

**Spine Project**: **Kadai** — a compounding startup codebase where yesterday's quick-and-dirty shortcuts create tomorrow's engineering lessons. Approximately **160 skill nodes** across 13 phases, plus a parallel **~40-node Algorithm Arena**.

- **v1 Authoring Scope**: Deep, 100% playable content for **P0–P3** (every visual/sim, all 8 steps, Kadai CLI → Raw HTTP → FastAPI, URL Shortener side quest, 4 Debugging Dungeons, 2 Incident Sirens, 3 Code Review Dojo PRs, and initial Algorithm Arena nodes). Complete navigable constellation nodes, syllabus specs, competency rubrics, and interactive preview labs for **P4–P12** with zero broken links (clearly labeled `"Coming in your journey"`).
- **Curriculum Flexibility**: Before coding content, generate `src/content/curriculum-map.ts` for approval. You may propose reordering, splitting, or refining nodes if learning science or 3+ YoE rigor warrants it—keeping Kadai, both FastAPI and Django, and every phase boss intact, with a one-line rationale per change.

| Phase | Target YoE | Title | Nodes | Exhaustive Skills, Embedded DSA & Kadai Evolution |
|---|---|---|---|---|
| **P0** | 0 *(Skippable)* | Day 1: Setup Your Desk | ~10 | Terminal fluency, Linux basics, Git internals (commits, branches, merge, rebase), venvs, calm traceback reading, `pdb` debugging. **Boss**: *Merge Conflict Lockout*. |
| **P1** | 0–0.5 *(Skippable)* | Python, Properly | ~24 | Memory model (aliasing/mutability), **Hash Maps** (`dict`/`set` internals), OOP & composition, custom exceptions, iterators/generators, decorators, context managers, typing, dataclasses, packaging, JSON I/O, Big-O intuition. **Kadai v0.1**: CLI shop + inventory deduper. **Boss**: *Mutable State Meltdown*. |
| **P2** | 0.5 | How the Web Works | ~12 | DNS, TCP/IP handshake, TLS, HTTP/1.1 vs HTTP/2 anatomy, headers, status codes, cookies, idempotency, REST constraints, raw request parsing. **Kadai v0.2**: Wire raw HTTP in Blueprint Workbench; feel why frameworks exist. **Boss**: *The Timeout Bottleneck*. |
| **P3** | 0.5–1.0 | FastAPI Production Core | ~16 | Path/query params, Pydantic v2 validation, CRUD, Dependency Injection graphs, custom middleware, error contracts, pagination, versioning, OpenAPI. **Kadai v1.0**: REST API + **Side Quest**: URL Shortener. **Boss**: *ZeroDay Malformed Payload Probe*. |
| **P4** | 1.0–1.5 | Databases, SQL & Transactions | ~16 | Relational modeling, joins, window functions, **B-Tree DSA & Indexes**, `EXPLAIN QUERY PLAN`, ACID, isolation levels, **optimistic/pessimistic locks**, SQLAlchemy ORM, Alembic migrations, N+1 trap, intro to NoSQL. **Kadai crisis**: Concurrent writes corrupt `orders.json` → migrate to SQLite/SQLAlchemy & fix **checkout double-spend race**. |
| **P5** | 1.5 | Django & DRF Mastery | ~14 | MTV vs FastAPI, Django ORM laziness, `select_related`/`prefetch_related`, Admin, CBVs, DRF Serializers/ViewSets/Permissions, signals vs explicit services. **Kadai rebuild** in Django + **Side Quest**: Pastebin Clone. **Boss**: *Zero-Downtime Migration Freeze*. |
| **P6** | 1.5–2.0 | Security, Auth & Red-Team | ~10 | Argon2/bcrypt hashing, Sessions vs JWT rotation, OAuth2/PKCE, RBAC/ABAC, OWASP Top 10 (SQLi, IDOR, CSRF, SSRF, XSS), CORS, Token-Bucket Rate Limiting, secrets hygiene. **Kadai v2.0**: Multi-role buyers/sellers. **Boss**: *ZeroDay Breach* (exploit 5 sandbox flaws, then patch production). |
| **P7** | 2.0 | Testing, Quality & Refactoring | ~10 | Testing pyramid, pytest fixtures, parametrization, fakes vs mocks, integration & contract tests, TDD loop, `ruff`, `mypy` strictness, refactoring tightly coupled code. Retrofit Kadai to 85%+ meaningful coverage. **Boss**: *Flaky Suite Lockdown*. |
| **P8** | 2.0–2.5 | Async, Caching, Queues & Payments | ~14 | `asyncio` event loop vs threads/multiprocessing, GIL, Redis cache-aside/invalidation/stampedes, **Heap Priority Task Queues**, Celery/RabbitMQ/Kafka concepts, **payment idempotency keys & webhook retries**, WebSockets/SSE, cursor pagination, profiling. **Kadai v3.0**: Live order tracking & resilient payment webhooks. **Boss**: *Payment Webhook Storm*. |
| **P9** | 2.5 | Docker, CI/CD & Observability | ~12 | Multi-stage Dockerfiles, Compose networking, 12-Factor config, GitHub Actions CI/CD, Gunicorn/Uvicorn + Nginx, structured JSON logs, Prometheus metrics, OpenTelemetry tracing, SLOs, on-call basics. **Boss**: *The 2 a.m. Production Outage* (Incident Siren + blameless postmortem). |
| **P10** | 2.5–3.0 | Clean Architecture & AI Backends | ~12 | Practical SOLID, Hexagonal/Layered architecture (routes → services → domain → repos), Repository & Unit of Work, Domain Events, Outbox pattern, **Graph dependency checks**, **Production AI-Backend Engineering** (LLM/RAG APIs, SSE streaming, async timeouts, circuit breakers, token rate-limiting, safe fallbacks). Refactor Kadai + ship resilient **AI Shopping Assistant**. |
| **P11** | 3.0+ | Distributed System Design | ~10 | Load balancing, DB replication & lag, sharding, consistent hashing, multi-tier caching, CDNs, CAP/PACELC, capacity estimation math. Case studies: rate limiter, notification service, news feed. **Boss**: *Diwali Flash Sale — 100x Traffic*. |
| **P12** | 3.0+ (SDE-2) | Capstone & Promotion Panel | ~8 | Scale Kadai to v4.0 or build from zero; Algorithm Arena finals; Machine Coding; HLD/LLD; STAR prep auto-seeded from Evidence Locker. **Final Boss**: Defend Kadai against ZeroDay's coordinated outage + pass **Staff Promotion Panel** → **SDE-2 Ready**. |

### Parallel Track: Algorithm Arena (~40 Nodes)
Unlocks 1 node/week starting in P1 so SDE-2 interview fluency grows steadily alongside backend engineering—using the same 8-step loop, step-through visualizers, and FSRS cards (timers off by default; optional timed mocks only in P12):
- **Foundations**: Big-O, arrays/strings, hash maps, two pointers, sliding window.
- **Core Structures**: Stacks, queues, linked lists, trees, heaps, tries, graphs.
- **Techniques**: Recursion/backtracking, binary search, sorting, BFS/DFS, intro DP.
- **Backend-Flavored Classics**: LRU cache, sliding-window rate limiter, top-K streams, interval merging, structured log parsing.

### Optional Elective (Non-Blocking)
- **GraphQL & gRPC Overview** (~3 nodes, unlocked after P5): when to choose them over REST.

### The "3+ YoE Engineering Judgment" Layer
Real SDE-2 readiness requires judgment, not just syntax. Integrate these work-simulation modes across phases:
- **Sprint Sims**: Ambiguous PM tickets requiring clarifying questions and realistic scoping before coding.
- **Legacy Code Archaeology**: Safely read, characterize, and modify messy, untested code.
- **Incident Sirens**: Simulated production outages with logs, traces, and metrics, ending in a short blameless postmortem.
- **Code Review Dojo**: Review simulated PRs—graded on real bugs caught **and** constructive, kind review tone.
- **Design Docs / RFCs & Tradeoff Arena**: Choose between two valid architectures and defend the choice with latency/memory/cost math.

## 4. Bilingual Tanglish System (`src/i18n/`)

- Every user-facing string is authored as a typed pair `{ en: string; ta: string }` where `ta` is natural, contemporary spoken Tanglish in Latin script (never archaic Tamil, never translated-sounding).
- **Code, Python keywords, SQL clauses, HTTP verbs, and industry terms ALWAYS stay in English** for job transferability. Concepts, analogies, hints, encouragement, and error translations use Tanglish.
- Provide `t(pair)` and a persisted global language toggle from Day 1, plus an inline **`"Idhu enna?"`** button on every concept and error card in English mode that expands the Tanglish intuition inline.

## 5. Visual Aesthetic Tokens ("Night-Shift Engineering Den · Tactile Hardware")

Define all tokens in one central tokens file in M1 before building components:
- **Surfaces**: Deep obsidian desktop (`#090D16`), elevated dark-slate hardware panels (`#111827` and `#161F30`), subtle hairline borders (`rgba(148, 163, 184, 0.14)`).
- **Hardware LED Semantics**:
  - `#38BDF8` — Unlocked / active cyan
  - `#34D399` — Healthy / mastered emerald
  - `#F59E0B` — Warm amber for `"Not yet"` recovery & telemetry warnings
  - `#A78BFA` — Boss crisis / ZeroDay violet
  - *Avoid generic purple-blue AI gradients, stock card grids, and harsh red failure states.*
- **Typography**: `Plus Jakarta Sans` (fallback `Inter`) for UI and story copy; `JetBrains Mono` for code, terminal output, telemetry, and XP counters.
- **Motion & Accessibility**: UI transitions under 400ms; 60 fps on mid-range mobile; WCAG AA contrast; visible keyboard focus rings; strict `prefers-reduced-motion` static fallbacks.
- **Microcopy Voice**: Warm, specific, candid, never patronizing. Praise strategy and engineering habits (*"Your test-first check caught that edge case early—that's SDE-2 discipline."*), never innate talent.

---

# FEW-SHOTS (Gold-Standard Schemas & Experience Patterns)

## Example A: Typed Concept Node Schema (`src/content/p3/fastapi-path-params.ts`)

```ts
export const node: ConceptNode = {
  id: "p3-path-params",
  phase: "P3",
  title: { en: "Path parameters", ta: "Path parameters - URL kulla irukka dynamic values" },
  minutes: 12,
  kadaiTieIn: "GET /products/{product_id} fetches one item from the Kadai catalog",
  playFirstHook: {
    engine: "blueprint-workbench",
    prompt: {
      en: "Route /products/7, /products/42, and /users/3 to the right handler.",
      ta: "/products/7, /products/42, apram /users/3 ah sariyaana handler ku route pannu."
    }
  },
  concept: {
    plain: {
      en: "A path parameter is a variable segment inside a URL route.",
      ta: "Path parameter na URL kulla maarura oru part - ovvoru product-kum ovvoru id."
    },
    analogy: {
      en: "Like a door number on a street: same street, different house.",
      ta: "Orey theru dhaan, aana ovvoru veetukkum vera door number - adhu madhiri."
    },
    tinkerCode: "@app.get('/products/{product_id}')\ndef get_product(product_id: int): ...",
    explainerId: "explainer-url-to-handler"
  },
  predictOutput: { /* snippet + options + warm amber feedback */ },
  workedExample: { /* Code Theater annotated walkthrough */ },
  parsons: { /* scrambled lines + canonical order */ },
  gap: { /* scaffolded fill-in-the-blank */ },
  freeCode: { starter, visibleTests, hiddenTests, astRules, hints: [h1, h2, h3] },
  explainItBack: { prompt, rubricModelAnswer },
  masteryCheck: { passMark: 0.85, items: [ /* zero-scaffold harder variant */ ] },
  fsrsCard: { front, back },
  notYet: { easierVariant, altExplanation, altExplainerId }
};
```

## Example B: Data-Driven Python Simulation (`src/content/sims/p1-mutable-default.ts`)

```ts
export const sim: PySimDef = {
  id: "p1-sim-mutable-default",
  conceptId: "p1-functions-defaults",
  engine: "code-visualizer",
  maxTraceSteps: 1000,
  title: { en: "The Shared Default Cart", ta: "Share aagura default cart list" },
  code: [
    "def add_item(item, cart=[]):",
    "    cart.append(item)",
    "    return cart",
    "",
    "a = add_item('rice')",
    "b = add_item('dal')",
    "print(a, b)"
  ].join("\n"),
  predict: [{
    atLine: 7,
    question: { en: "What will print?", ta: "Enna print aagum?" },
    options: ["['rice'] ['dal']", "['rice', 'dal'] ['rice', 'dal']"],
    answer: 1,
    feedback: {
      en: "Not yet. Check the heap diagram: both calls point to ONE list created when the function was defined.",
      ta: "Innum konjam dhaan. Heap diagram paaru: rendu call um function define pannumbodhe create aana OREY list ah dhaan point pannudhu."
    }
  }],
  poke: {
    editable: ["cart=[]"],
    hint: { en: "Try cart=None and create a fresh list inside.", ta: "cart=None podu, ulla oru pudhu list create pannu." }
  },
  build: { goal: "Each call returns its own independent list", hiddenTests: "p1_mutable_default" },
  evidenceLockerEntry: "Diagnosed and fixed Python's mutable default argument trap"
};
```

## Example C: Data-Driven SVG Explainer (`src/content/explainers/url-to-handler.ts`)

```ts
export const explainer: ExplainerDef = {
  id: "explainer-url-to-handler",
  frames: [
    {
      scene: "client-sends-request",
      caption: { en: "Client requests GET /products/42.", ta: "Client GET /products/42 nu request anuppudhu." }
    },
    {
      scene: "router-matches-pattern",
      highlightCode: [1],
      caption: { en: "FastAPI router matches /products/{product_id}.", ta: "FastAPI router andha pattern ah match pannudhu." }
    },
    {
      scene: "value-validated-int",
      highlightCode: [2],
      caption: { en: "'42' is validated and converted to int 42.", ta: "'42' validate aagi integer 42 ah maarudhu." }
    }
  ],
  tryIt: { input: "product_id", default: "42", rerun: true }
};
```

## Example D: "Not Yet" Traceback De-mystifier Pattern

- **Trigger**: `KeyError: 'price'` on Line 7 (NEVER render a red X or `"FAILED"`).
- **Warm Amber Card (`#F59E0B` accent)**:
  - **Headline**: `"Not yet — Python couldn't find the key 'price' inside your dict (Line 7)."`
  - **Inline Tanglish (`"Idhu enna?"`)**: `"Un dictionary box ulla 'price' ngira key illa. Spelling check pannu, illana .get('price', 0) use panni safe-aa eduthukkalaam."`
  - **Pictorial Cue**: Mini key-value comparison showing existing keys `['name', 'cost']` vs. requested `'price'`.
  - **Job-Readiness Toggle**: Collapsible **`Inspect Raw Traceback`** drawer displaying the exact unedited Python stack trace.

## Example E: HearthOS Live Outage Flow

1. Learner opens HearthOS → subtle amber pulse on **Inbox** and **Telemetry Console**.
2. Inbox Ticket #12 (Priya, Founder): *"Kadai checkout double-sold the last packet of filter coffee during morning rush. Check the telemetry logs."*
3. **Telemetry Console**: Animated request trace shows two concurrent checkouts reading `orders.json` simultaneously → amber alert (`Concurrent Write Race`).
4. **Blueprint Workbench**: Learner wires a SQLite Transaction Lock block between Handler and Storage → requests serialize cleanly and turn emerald (`#34D399`).
5. **Dev IDE**: Learner implements the Python/SQL fix in CodeMirror → clicks `Submit` → Pyodide runs hidden concurrency `pytest` suite → LEDs turn emerald, XP counts up, and *"Migration Survivor"* logs to the **Evidence Locker**.

---

# MILESTONES (Build Strictly in Order; App Stays Runnable at Every Commit)

| Milestone | Scope & Core Deliverables |
|---|---|
| **M1: HearthOS Shell & Curriculum Map** | Vite + React 19 + TS + Tailwind + Framer Motion scaffold, central Night-Shift design tokens, responsive HearthOS workstation shell (desktop dock + mobile tabs), `StorageAdapter` (quota guard + JSON export/import), `t()` Tanglish engine, Dashboard & Kadai Status Card, plus approved `src/content/curriculum-map.ts`. |
| **M2: Learning Engine, Constellation & Blueprint Workbench** | Typed content schemas, zoomable animated 13-phase **Skill Constellation** (+ Algorithm Arena toggle), unified 8-step `MissionEngine`, accessible `BlueprintWorkbench` (Parsons + pipeline wiring), Mastery Gate, and warm amber `"Not yet"` flow. |
| **M3: Dev IDE, Pyodide Worker & Traceback De-mystifier** | CodeMirror 6 + lazy-loaded Pyodide `0.27.2` Web Worker with all 3 mandatory FastAPI/ASGI WASM workarounds + live `micropip` compatibility smoke-test, hybrid `Run`/`Submit` pytest + AST grader, and Traceback De-mystifier (with Tanglish helper + collapsible Raw Traceback drawer). |
| **M3.5: Python Simulation Lab (`PySimLab`)** | `sys.settrace` trace-and-replay visualizer (1,000-step cap + 3s worker timeout + infinite-loop guard), all 5 sim modes (Watch/Predict/Poke/Break/Build), 3 P1 micro-worlds (`ShopShelfSim`, `PriceTagHashSim`, `CodeRobotSim`), and `BigOPlayground`. |
| **M4: Visual Explainer System & Telemetry Console** | Data-driven `<Explainer>` SVG engine (play/pause/step/scrub/speed/"Try it yourself"/reduced-motion), Code Theater ("Hijack & Tinker"), and Active DB & Server Telemetry Console (live SQLite explorer + `1x -> 10x -> 100x` load simulator). |
| **M5: Gamification & 3+ YoE Work Modes** | Difficulty-scaled XP with anti-grind decay, Ranks, Streak Shields, Badges, Evidence Locker, Engineering Crisis Bosses (with HP bar + Confidence Lap), Debugging Dungeon, Incident Sirens (postmortems), Code Review Dojo, Sprint Sims, and Tradeoff Arena shell. |
| **M6: Learner Systems** | Onboarding Placement (skippable P0–P1 with full XP), ~20-min Phase Test-Out gates, `ts-fsrs` Morning Standup Recall Queue, Focus Session overlay (gentle Page Visibility API), and global `"Idhu enna?"` helper. |
| **M7: Sage (BYOK AI Mentor)** | Privacy-explicit Settings screen, `src/services/sage.ts` browser-direct Anthropic adapter (`claude-sonnet-5-5`, Attempt-First Gate, Socratic guardrails, lesson metadata injection), and first-class offline 3-tier hint-ladder fallback. |
| **M8a: Deep Campaign Content (P0–P1)** | Full playable missions for P0 & P1 (all visual labs, 2 sims per core P1 node, Kadai v0.1 CLI + deduper, 2 Debugging Dungeons, initial Algorithm Arena nodes, P0 & P1 bosses). |
| **M8b: Deep Campaign Content (P2–P3 + P4–P12 Previews)** | Full playable missions for P2 & P3 (Raw HTTP → FastAPI Kadai v1.0, URL Shortener side quest, 2 Debugging Dungeons, 2 Incident Sirens, 3 Code Review Dojo PRs, ZeroDay Probe #1 boss) + complete 160-node navigable constellation stubs & interactive preview labs for P4–P12. |
| **M9: Hardening, Security Audit & Vercel Ship** | Automated content-completeness gate script (`npm run validate:content`), full Vitest unit suite (FSRS, XP decay, AST/grading, Traceback De-mystifier), full Playwright E2E suite (all user flows + sim step-back + infinite-loop recovery + reduced-motion), XSS/CSP audit, Lighthouse accessibility pass, `vercel.json`, and Vercel deploy README. |

---

# RESPONSE (Antigravity Build & Verification Protocol)

1. **Always start in Planning mode**: Output the *Implementation Plan* and *Task List* artifacts and wait for approval before writing code for any milestone. Ask at most 3 clarifying questions, only if genuinely blocked; otherwise state your assumptions and proceed.
2. **One milestone at a time**: Keep the app compiling and runnable at every commit. Never leave broken routes or dangling links.
3. **Automated Content Quality Gate**: Maintain a build-checked script (`npm run validate:content`) that fails if any authored node is missing a visual/sim, any of the 8 loop steps, a `{ en, ta }` pair, 3 hints, a mastery check, or an FSRS card.
4. **Mandatory Verification Gate (After Every Milestone)**:
   - Run `npm run typecheck`, `npm run build`, `npm run validate:content` (from M8a onward), and relevant Vitest + Playwright tests; fix every error before advancing.
   - Launch the live app via the browser agent and inspect screenshots at both **desktop (`1440x900`)** and **mobile (`390x844`)** viewports.
   - Write a blunt **3-bullet Visual & Game-Feel Self-Critique** (checking workstation immersion, animation smoothness, WCAG contrast, zero generic AI look, and natural Tanglish tone) and fix any defects immediately before requesting approval.
5. **Milestone Walkthrough Report Format**: Keep reports short and honest with 6 sections:
   - **(a) What was built**
   - **(b) How to run it**
   - **(c) Real test & verification results** (including any failures fixed)
   - **(d) Desktop & mobile screenshots + 3-bullet self-critique**
   - **(e) Known gaps**
   - **(f) Proposed next milestone plan**
6. **Hard Never-Rules**:
   - Never hardcode bare UI strings in components (always `{ en, ta }`).
   - Never ship a red `"Wrong"` / `"Failed"` / `"Game Over"` state.
   - Never add hearts/lives, FOMO notifications, forced leaderboards, or default assessment timers.
   - Never use `dangerouslySetInnerHTML` or send the user's API key anywhere except `https://api.anthropic.com`.
   - Never place external links inside the core learning loop.
7. **Definition of Done**: A learner can start from zero Python backend knowledge, play through HearthOS across all 13 phases, and finish with a portfolio-grade Kadai backend, a verifiable Evidence Locker, and the practical engineering judgment of a 3+ YoE SDE-2—backed by real evidence, not hype.