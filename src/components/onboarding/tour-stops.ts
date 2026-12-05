import type { BilingualString } from '../../i18n/types';
import type { WorkspaceView } from '../hearthOS/types';

export type TourSubTab =
  | 'ide'
  | 'asgi'
  | 'git'
  | 'load'
  | 'sqlite'
  | 'graph'
  | 'matrix'
  | 'scratchpad'
  | 'hints'
  | 'sage';

export interface TourStop {
  id: string;
  view: WorkspaceView;
  subTab?: TourSubTab;
  target: string;
  chapter: BilingualString;
  badge: BilingualString;
  title: BilingualString;
  whatAndWhy: BilingualString;
  howToUse: BilingualString;
  highlights: BilingualString[];
}

export const TOUR_STOPS: TourStop[] = [
  {
    id: 'cockpit-welcome',
    view: 'dashboard',
    target: 'tour-hero',
    chapter: { en: 'Cockpit Home', ta: 'Cockpit Home' },
    badge: { en: '1/19 • Cockpit • What & Why', ta: '1/19 • Cockpit • Enna & Yen?' },
    title: {
      en: 'Welcome! You Are Intern #1 at Hearthstack Labs',
      ta: 'Vanakkam! Neenga Thaan Kadai Intern #1',
    },
    whatAndWhy: {
      en: 'Grow Kadai (a neighbourhood shop) from a tiny Python script into a production backend. Every lesson is play-first, self-paced with zero timers, and mistakes show warm "Not yet" coaching instead of "Wrong".',
      ta: 'Coding zero-la irundhu "Kadai" shop-a oru real backend-aa build panni kaththukalam! Timer illa, "Wrong" illa — thappu panna warm "Not yet" hints tharuvom.',
    },
    howToUse: {
      en: 'Click Start / Resume Mission right here anytime to jump into your recommended next lesson.',
      ta: 'Eppo venumnaalum indha Mission card click panni unga next lesson-kku pogalam.',
    },
    highlights: [
      { en: 'Zero-shame "Not yet" feedback', ta: 'Zero-shame "Not yet" guide' },
      { en: 'Kadai real-shop storyline', ta: 'Kadai real-shop storyline' },
      { en: '100% playable offline of AI', ta: 'AI key illaamale full play' },
    ],
  },
  {
    id: 'cockpit-kadai-dossier',
    view: 'dashboard',
    target: 'tour-kadai-status',
    chapter: { en: 'Kadai & Dossier', ta: 'Kadai & Dossier' },
    badge: { en: '2/19 • Architecture & Progress', ta: '2/19 • Kadai Topology' },
    title: {
      en: 'Live Kadai Topology & Engineer Dossier',
      ta: 'Live Kadai Architecture & Unga Dossier',
    },
    whatAndWhy: {
      en: 'Watch Kadai physically evolve on the right as you progress — from a local CLI script (v0.1) to FastAPI, SQLite, Django, Async queues, and 100x multi-region scale. Your Dossier tracks Rank (Intern → SDE-2), Streak, and earned Shield Days.',
      ta: 'Neenga progress aaga aaga Kadai architecture CLI-la irundhu FastAPI, SQLite, Django, Async cluster-nu grow aaguradha live-aa paakalam. Keela unga Rank, XP, Streak & Shield Days irukkum.',
    },
    howToUse: {
      en: 'Click the Kadai topology card to jump into Server Telemetry, or click Evidence to open your portfolio.',
      ta: 'Kadai card click panna Telemetry-kku pogum; Evidence link unga portfolio open pannum.',
    },
    highlights: [
      { en: 'Evolving Kadai v0.1 → v3.x map', ta: 'Valarum Kadai v0.1 → v3.x' },
      { en: 'Intern → SDE-2 rank ladder', ta: 'Intern → SDE-2 rank ladder' },
      { en: 'Earned streak Shield Days', ta: 'Streak kaakka Shield Days' },
    ],
  },
  {
    id: 'cockpit-daily-queue',
    view: 'dashboard',
    target: 'tour-stations',
    chapter: { en: 'Daily Sprint Queue', ta: 'Daily Sprint Queue' },
    badge: { en: '3/19 • Daily Routine & Roadmap', ta: '3/19 • Daily Queue' },
    title: {
      en: "Today's Engineering Queue & 13-Phase Strip",
      ta: 'Daily Engineering Queue & 13-Phase Path',
    },
    whatAndWhy: {
      en: 'Each day you have 3 clear tracks: 5-minute Morning Standup recall, active Ops tickets/crises, and quick shortcuts straight to Sim Lab, Dev IDE, and 100x Telemetry. Below sits the P0–P12 campaign strip.',
      ta: 'Daily 3 quick tracks irukku: 5-min Morning Standup recall, Ops incident battles, apram Sim Lab / Dev IDE / 100x Telemetry shortcuts.',
    },
    howToUse: {
      en: 'Follow 1 mission + 1 short Standup review per day for steady 0-to-SDE-2 momentum.',
      ta: 'Daily 1 lesson + 5-min Standup revise panna podhum — steady-aa SDE-2 level-ku varalam!',
    },
    highlights: [
      { en: '5-min FSRS Standup shortcut', ta: '5-min FSRS Standup shortcut' },
      { en: 'Active Ops & Crisis launcher', ta: 'Ops & Crisis shortcut' },
      { en: 'Direct Bench tools', ta: 'Direct Workbench launchers' },
    ],
  },
  {
    id: 'global-topbar',
    view: 'dashboard',
    target: 'tour-top-tools',
    chapter: { en: 'Search & Top Tools', ta: 'Search & Top Tools' },
    badge: { en: '4/19 • Global Productivity Bar', ta: '4/19 • Ctrl+K & Top Tools' },
    title: {
      en: 'Ctrl+K Command Palette, Placement & Deep Focus',
      ta: 'Ctrl+K Search, Test-Out & Deep Focus',
    },
    whatAndWhy: {
      en: 'Press Ctrl+K (or click Search) anywhere to jump to any of the 11 views, 160+ lessons, or crisis tools in one keystroke. Top-right buttons also let you take Placement/Test-Out (skip P0/P1 if you already know basics) or start a 25m Deep Focus timer.',
      ta: 'Enga irundhaalum Ctrl+K press panni entha tool or lesson-kum instant-aa jump pannalam. Top-right-la Python therinja skip panna Placement & 25m Deep Focus timer irukku.',
    },
    howToUse: {
      en: 'Complete beginners can ignore Placement and start Lesson 1; experienced coders can test out anytime.',
      ta: 'Beginners Placement skip pannitu Lesson 1-la irundhu start pannunga!',
    },
    highlights: [
      { en: 'Ctrl+K global quick jump', ta: 'Ctrl+K instant jump' },
      { en: 'Skippable P0/P1 Placement', ta: 'P0/P1 Test-Out skip option' },
      { en: 'Gentle Focus timer (+XP)', ta: 'Deep Focus 25m timer' },
    ],
  },
  {
    id: 'global-nav-tanglish',
    view: 'dashboard',
    target: 'tour-top-lang',
    chapter: { en: 'Dock, EN/TA & Glossary', ta: 'Dock, EN/TA & Word Help' },
    badge: { en: '5/19 • Navigation & Bilingual Help', ta: '5/19 • Tanglish & Glossary' },
    title: {
      en: 'Command Rail, EN/Tanglish, Themes & "Idhu enna?"',
      ta: 'Sidebar Dock, Tanglish, Theme & "Idhu enna?"',
    },
    whatAndWhy: {
      en: 'The left Command Rail (and Mobile Workbench drawer on phones) holds every HearthOS app. In the footer (or top-right on mobile), toggle English ↔ Tanglish, Dark Obsidian ↔ Light Paper theme, or open the "Idhu enna?" technical dictionary.',
      ta: 'Left rail (mobile-la bottom Workbench) vazhiyaa ella app-kum pogalam. Keela irukra buttons-la English ↔ Tanglish, Dark/Light theme, matrum "Idhu enna?" word dictionary open pannalam.',
    },
    howToUse: {
      en: 'Try switching Tanglish right inside this tour card header, or open "Idhu enna?" whenever a term feels unfamiliar.',
      ta: 'Tech word puriyala na udane "Idhu enna?" click panni simple meaning paarunga!',
    },
    highlights: [
      { en: 'Collapsible Command Rail', ta: 'Collapsible left rail' },
      { en: 'EN ↔ Tanglish live switch', ta: 'EN ↔ Tanglish toggle' },
      { en: '"Idhu enna?" tech glossary', ta: '"Idhu enna?" tech dictionary' },
    ],
  },
  {
    id: 'mission-studio-loop',
    view: 'mission',
    target: 'tour-mission-stepper',
    chapter: { en: 'Mission Studio (8 Steps)', ta: 'Mission Studio (8 Steps)' },
    badge: { en: '6/19 • Guided Learning Engine', ta: '6/19 • 4-Act, 8-Step Loop' },
    title: {
      en: 'Mission Studio: The 8-Step Play-First Learning Loop',
      ta: 'Mission Studio: 8-Step Play-First Lesson Flow',
    },
    whatAndWhy: {
      en: 'We switched into Mission Studio! Every authored lesson follows 4 Acts (8 steps): Play Hook → Predict → Code Theater ("Hijack & Tinker") → Blueprint/Parsons → Scaffold & Fade Python repair → Standup Explain-It-Back → ≥85% Mastery Gate → FSRS Recall.',
      ta: 'Ipo namma Mission Studio-kku vandhuttom! Ella lesson-um 8 steps pogum: Play Hook → Predict → Code Theater → Blueprint → Scaffold Code → Explain → 85% Mastery Gate → FSRS Recall.',
    },
    howToUse: {
      en: 'Step through the left pane one act at a time; completed acts turn green so you can revisit any step.',
      ta: 'Left side-la irukra steps-a ovvonna mudichittu next ponga — eppo venumnaalum previous step revisit pannalam.',
    },
    highlights: [
      { en: 'Code Theater (Hijack & Tinker)', ta: 'Code Theater live hijack' },
      { en: 'Scaffold-and-fade coding', ta: 'Step-by-step scaffold code' },
      { en: '85%+ mastery gate (no limit)', ta: '85%+ mastery unlimited retries' },
    ],
  },
  {
    id: 'mission-workbench',
    view: 'mission',
    subTab: 'scratchpad',
    target: 'tour-mission-workbench',
    chapter: { en: 'Mission Workbench', ta: 'Mission Workbench' },
    badge: { en: '7/19 • Scratchpad, Hints & Sage', ta: '7/19 • Scratchpad, Hints & Sage' },
    title: {
      en: 'Persistent Workbench: Scratchpad, 3-Tier Hints & Sage AI',
      ta: 'Right Workbench: Python Pad, 3 Hints & Sage AI',
    },
    whatAndWhy: {
      en: 'While reading or solving on the left, the right pane stays live! Test ideas in the Python 3.12 Scratchpad (with Traceback De-mystifier), unlock the 3-tier offline Hint Ladder + Tanglish card, or ask Sage AI for Socratic nudges.',
      ta: 'Left-la lesson paarkumbodhe right-la Python Scratchpad run pannalam, 3-tier offline Hints + Tanglish card paakalam, illana Sage AI kitta Socratic hints kekkalam!',
    },
    howToUse: {
      en: 'Press Ctrl+Enter in the Scratchpad to run code, or switch tabs above to inspect Hints (3) and Sage AI.',
      ta: 'Scratchpad-la Ctrl+Enter press panna Python run aagum; mela irukra tabs-la Hints & Sage AI irukku.',
    },
    highlights: [
      { en: 'Pyodide 3.12 Scratchpad', ta: 'Pyodide 3.12 Tinker Pad' },
      { en: '3-Tier Offline Hint Ladder', ta: '3-Tier Offline Hints' },
      { en: 'Socratic Sage AI Mentor', ta: 'Socratic Sage AI Mentor' },
    ],
  },
  {
    id: 'constellation-map',
    view: 'constellation',
    subTab: 'graph',
    target: 'tour-constellation-stage',
    chapter: { en: 'Skill Constellation', ta: 'Skill Constellation' },
    badge: { en: '8/19 • Star Map & DSA Track', ta: '8/19 • 13-Phase Star Map' },
    title: {
      en: 'Skill Constellation & Algorithm Arena',
      ta: '13-Phase Star Map & Algorithm Arena',
    },
    whatAndWhy: {
      en: 'Explore the entire 13-phase backend journey (~160 Campaign nodes from P0 to P12) as an interactive glowing star map, or toggle to the parallel Algorithm Arena (~40 DSA nodes) tied directly to Kadai scaling bottlenecks.',
      ta: 'Full 13-phase backend journey (~160 nodes) indha zoomable Star Map-la paakalam! Mela irukra toggle-la parallel Algorithm Arena (~40 DSA problems)-kum maaralam.',
    },
    howToUse: {
      en: 'Drag to pan, zoom in/out, and click any star node to inspect prerequisites, Kadai tie-in, and launch it.',
      ta: 'Map-a drag & zoom panni entha star-a click pannaalum Node Inspector open aagum.',
    },
    highlights: [
      { en: 'P0–P12 Campaign (~160 nodes)', ta: 'P0–P12 Campaign (~160 nodes)' },
      { en: 'Algorithm Arena (~40 DSA)', ta: 'Algorithm Arena (~40 DSA)' },
      { en: 'Interactive Node Inspector', ta: 'Node Inspector & prereqs' },
    ],
  },
  {
    id: 'constellation-matrix',
    view: 'constellation',
    subTab: 'matrix',
    target: 'tour-constellation-toolbar',
    chapter: { en: 'Phase Matrix Syllabus', ta: 'Phase Matrix Syllabus' },
    badge: { en: '9/19 • Searchable Curriculum', ta: '9/19 • Full Syllabus Matrix' },
    title: {
      en: 'Phase Matrix: Searchable 13-Phase Syllabus',
      ta: 'Phase Matrix: Ellaa Lessons Search & Filter',
    },
    whatAndWhy: {
      en: 'Prefer a structured list over a star map? Switch to Phase Matrix to search by keyword or tag, filter by Ready / Mastered / Preview, and inspect P0–P3 playable missions plus P4–P12 competency previews.',
      ta: 'List view venum na Phase Matrix switch pannunga! Keyword search panni P0–P3 playable missions & P4–P12 preview specs ellam paakalam.',
    },
    howToUse: {
      en: 'Use the Search bar or status filter pills on the top right to locate any topic in seconds.',
      ta: 'Search bar & status pills use panni entha topic-ayum seconds-la kandupidikkalam.',
    },
    highlights: [
      { en: 'Instant keyword & tag search', ta: 'Instant keyword search' },
      { en: 'Ready / Mastered / Preview filters', ta: 'Ready / Mastered filters' },
      { en: 'Bosses & YoE target per phase', ta: 'Ovvoru phase Boss & YoE info' },
    ],
  },
  {
    id: 'simlab-xray',
    view: 'simLab',
    target: 'tour-simlab-catalog',
    chapter: { en: 'Python Sim Lab', ta: 'Python Sim Lab' },
    badge: { en: '10/19 • X-Ray Memory & Micro-Worlds', ta: '10/19 • PySimLab Visualizer' },
    title: {
      en: 'PySimLab: See Python Memory, Stack & Big-O Live',
      ta: 'PySimLab: Python Memory & Code X-Ray Lab',
    },
    whatAndWhy: {
      en: 'PySimLab traces real Python line-by-line via sys.settrace so you can step forward AND step back through Call Stack frames and Heap pointers. It also includes 4 micro-worlds (ShopShelf, PriceTag Hash, CodeRobot, Big-O Playground) and a Custom Code Tracer.',
      ta: 'Code line-by-line epdi run aagudhu nu Call Stack & Heap arrows-oda paakalam — step forward & step back pannalam! Idhula ShopShelf, Hash, CodeRobot, Big-O & Custom Tracer ellame irukku.',
    },
    howToUse: {
      en: 'Pick a lab from the left catalog, then switch between Watch, Predict, Poke, Break it, and Build it modes!',
      ta: 'Left catalog-la oru lab choose panni Watch, Predict, Poke, Break it, Build it modes try pannunga!',
    },
    highlights: [
      { en: '5 modes (Watch → Build it)', ta: '5 modes (Watch → Build it)' },
      { en: 'Step-back stack & heap trace', ta: 'Step-back stack & heap trace' },
      { en: '3s infinite-loop safety guard', ta: '3s infinite-loop protection' },
    ],
  },
  {
    id: 'devide-editor',
    view: 'devIde',
    subTab: 'ide',
    target: 'tour-ide-workspace',
    chapter: { en: 'Dev IDE & Python 3.12', ta: 'Dev IDE & Python 3.12' },
    badge: { en: '11/19 • Multi-File Virtual Repo', ta: '11/19 • /workspace/kadai IDE' },
    title: {
      en: 'Dev IDE: Multi-File Kadai Repo & Traceback De-mystifier',
      ta: 'Dev IDE: Multi-File Kadai Code & Calm Traceback',
    },
    whatAndWhy: {
      en: 'Write and run multi-file Python 3.12 code in your persisted /workspace/kadai repository using CodeMirror 6 + Pyodide. Whenever an error happens, Traceback De-mystifier translates it into plain English, Tanglish analogy, and a collapsible raw stack trace.',
      ta: 'Unga /workspace/kadai multi-file repo-la Python 3.12 run pannalam. Error vandhaa Traceback De-mystifier bayamuruthama plain English + Tanglish-la enna problem nu explain pannum.',
    },
    howToUse: {
      en: 'Select any file tab, click "+ File" to add a module, and hit Run (or Ctrl+Enter) to see Output or Diagnostics.',
      ta: 'File tab select pannitu "+ File" vazhiyaa pudhu module add panni Run pannalam.',
    },
    highlights: [
      { en: 'Persistent /workspace/kadai VFS', ta: 'Saved /workspace/kadai files' },
      { en: 'Pyodide 3.12.7 Web Worker', ta: 'Pyodide 3.12.7 Web Worker' },
      { en: 'Traceback De-mystifier', ta: 'Calm Traceback De-mystifier' },
    ],
  },
  {
    id: 'devide-asgi-git',
    view: 'devIde',
    subTab: 'asgi',
    target: 'tour-ide-modes',
    chapter: { en: 'ASGI Tester & Git Sim', ta: 'ASGI Tester & Git Sim' },
    badge: { en: '12/19 • FastAPI & Git Sandbox', ta: '12/19 • FastAPI & Git Terminal' },
    title: {
      en: 'HTTP / ASGI Tester & Git Terminal Simulator',
      ta: 'In-Browser FastAPI Tester & Git Terminal',
    },
    whatAndWhy: {
      en: 'Switch tabs in Dev IDE to fire live GET/POST requests directly against your in-browser FastAPI app via ASGITransport (seeing real 200 OK and 422 Pydantic responses), or open Git & Bash to practice commits, branches, merges, and rebases safely.',
      ta: 'Dev IDE mela irukra HTTP/ASGI Tester tab-la unga FastAPI routes-a browser-laye test pannalam (200/422 JSON)! Pakkathula Git & Bash simulator-la branch, commit, merge practice pannalam.',
    },
    howToUse: {
      en: 'Click "Send ASGI Request" to inspect status codes & JSON payloads, or switch to the "Git & Bash" tab.',
      ta: '"Send ASGI Request" click panni API response paarunga, illana "Git & Bash" tab open pannunga.',
    },
    highlights: [
      { en: 'Live FastAPI ASGITransport', ta: 'Live FastAPI ASGITransport' },
      { en: '200 / 422 Pydantic inspection', ta: '200 / 422 JSON payload check' },
      { en: 'Interactive Git branch/merge sim', ta: 'Safe Git branch & merge sim' },
    ],
  },
  {
    id: 'blueprint-lab',
    view: 'blueprint',
    target: 'tour-blueprint-stage',
    chapter: { en: 'Blueprint Workbench', ta: 'Blueprint Workbench' },
    badge: { en: '13/19 • Drag-and-Wire Engine', ta: '13/19 • Architecture & Parsons' },
    title: {
      en: 'Blueprint Lab: Architecture Wiring & Parsons Puzzles',
      ta: 'Blueprint Lab: Pipeline Wiring & Code Blocks',
    },
    whatAndWhy: {
      en: 'Learn backend structure before fighting syntax typos! Wire Client → TLS Proxy → Rate Limiter → FastAPI → Database pipelines visually, or unscramble and indent Python Parsons blocks with drag-and-drop or keyboard arrows.',
      ta: 'Typing mistake bayam illaama backend flow kaththukalam! Client → Gateway → Middleware → Handler → DB-a connect pannalam, illana Python Parsons blocks arrange & indent pannalam.',
    },
    howToUse: {
      en: 'Pick a P1, P2, or P3 blueprint above, connect or reorder blocks (mouse or keyboard), and verify your architecture.',
      ta: 'Mela oru blueprint choose panni blocks wire/arrange pannittu Verify click pannunga.',
    },
    highlights: [
      { en: 'Visual pipeline wiring', ta: 'Visual request-path wiring' },
      { en: 'Indented Parsons puzzles', ta: 'Indent-aware Parsons blocks' },
      { en: 'Full keyboard accessibility', ta: 'Full keyboard navigation' },
    ],
  },
  {
    id: 'telemetry-load',
    view: 'telemetry',
    subTab: 'load',
    target: 'tour-telemetry-stage',
    chapter: { en: '100x Load Simulator', ta: '100x Load Simulator' },
    badge: { en: '14/19 • Scaling & Reliability', ta: '14/19 • 1x → 100x Traffic Sim' },
    title: {
      en: 'Telemetry Console: 1x → 100x Diwali Traffic Simulator',
      ta: 'Telemetry Console: 1x → 100x Server Load Lab',
    },
    whatAndWhy: {
      en: 'Slide Kadai traffic from 1x to 100x Diwali flash-sale load and watch DB connection pool exhaustion, p95 latency spikes, and circuit breakers trip in real time — then toggle Redis Cache-Aside, Read Replicas, or Rate Limiting to stabilize the cluster.',
      ta: 'Traffic slider-a 1x-la irundhu 100x Diwali sale-kku move panni paarunga — DB pool saturation & circuit breaker trip aaguradha paakalam, apram Redis Cache / Read Replica on panni fix pannalam!',
    },
    howToUse: {
      en: 'Drag the Traffic Load Multiplier slider or click "100x (Diwali Meltdown)", then enable architecture mitigations.',
      ta: 'Traffic slider move pannitu Redis Cache-Aside / Read Replica toggles on panni difference paarunga.',
    },
    highlights: [
      { en: '1x to 100x live load slider', ta: '1x to 100x traffic slider' },
      { en: 'Pool, latency & breaker telemetry', ta: 'Pool, p95 & circuit breaker' },
      { en: 'Cache & replica mitigations', ta: 'Cache & replica tuning' },
    ],
  },
  {
    id: 'telemetry-sqlite',
    view: 'telemetry',
    subTab: 'sqlite',
    target: 'tour-telemetry-stage',
    chapter: { en: 'SQLite & EXPLAIN Plan', ta: 'SQLite & EXPLAIN Plan' },
    badge: { en: '15/19 • In-Browser SQL Lab', ta: '15/19 • SQLite Query Inspector' },
    title: {
      en: 'SQLite Explorer & EXPLAIN QUERY PLAN Visualizer',
      ta: 'SQLite Explorer & B-Tree Index Inspector',
    },
    whatAndWhy: {
      en: 'Inside DB & Telemetry, switch to SQLite Explorer to inspect Kadai tables, run live SQL queries, and compare a slow Full Table Scan against an indexed B-Tree lookup using real EXPLAIN QUERY PLAN output.',
      ta: 'Adhey Telemetry Console-la SQLite Explorer tab-la live SQL run panni Full Table Scan vs B-Tree Index speed difference-a EXPLAIN QUERY PLAN vazhiyaa paakalam!',
    },
    howToUse: {
      en: 'Run the sample queries or write your own SELECT / CREATE INDEX statements and inspect the query plan.',
      ta: 'Sample SQL queries run panni Table Scan vs Index search plan-a compare pannunga.',
    },
    highlights: [
      { en: 'Live in-browser SQLite engine', ta: 'Browser-la live SQLite engine' },
      { en: 'EXPLAIN QUERY PLAN viewer', ta: 'EXPLAIN QUERY PLAN viewer' },
      { en: 'Table Scan vs B-Tree Index', ta: 'Scan vs B-Tree Index race' },
    ],
  },
  {
    id: 'ops-war-room',
    view: 'inbox',
    target: 'tour-crisis-modes',
    chapter: { en: 'Ops & 6 Crisis Modes', ta: 'Ops & 6 Crisis Modes' },
    badge: { en: '16/19 • Workmodes & War Room', ta: '16/19 • Tickets & Crisis Battles' },
    title: {
      en: 'Ops Hub: Sprint Board & 6 Engineering Crisis Modes',
      ta: 'Ops Hub: Sprint Tickets & 6 War Room Modes',
    },
    whatAndWhy: {
      en: 'Triage real tickets from Priya & Karthik on the Kanban board — including Sprint Clarifier questions so you clarify specs before coding. Above, launch 6 real-world engineering modes: Boss Battles, Debugging Dungeons, Incident Sirens, PR Review Dojo, Legacy Archaeology, and RFC Tradeoff Arena.',
      ta: 'Priya & Karthik tickets-a Kanban board-la manage panni ambiguous specs-ku kelvi kekkalam. Mela Bosses, Debugging Dungeons, Incident Sirens, PR Dojo, Legacy Archaeology & RFC Arena irukku!',
    },
    howToUse: {
      en: 'Click any of the 6 Crisis pills above to enter the War Room, or ask a Sprint Clarifier question on a To-Do card.',
      ta: 'Mela irukra 6 War Room buttons click panni Boss, Bug Dungeon, or PR review play pannunga!',
    },
    highlights: [
      { en: 'PM Sprint Clarifier Kanban', ta: 'PM Sprint Clarifier Kanban' },
      { en: 'Bosses, Dungeons & Sirens', ta: 'Bosses, Dungeons & Sirens' },
      { en: 'PR Dojo, Archaeology & RFCs', ta: 'PR Dojo, Legacy & RFC Arena' },
    ],
  },
  {
    id: 'standup-fsrs',
    view: 'standup',
    target: 'tour-standup-queue',
    chapter: { en: 'Standup FSRS Queue', ta: 'Standup FSRS Queue' },
    badge: { en: '17/19 • Spaced Repetition', ta: '17/19 • 5-Min FSRS Standup' },
    title: {
      en: 'Morning Standup: FSRS Flashcards & Cold-Start Repair',
      ta: 'Morning Standup: FSRS Recall & Warm-Up Repair',
    },
    whatAndWhy: {
      en: 'Every concept you master automatically schedules an FSRS spaced-repetition card here so you never forget Python memory models, HTTP, or SQL weeks later. Finish with a quick 4-line Cold-Start code repair to keep syntax sharp.',
      ta: 'Neenga mudikkira ovvoru lesson-um inga FSRS recall card-aa add aagum — padichadha marakkaama irukka 5-min flashcards + chinna Python fix warm-up irukku.',
    },
    howToUse: {
      en: 'Try recalling the answer (tap "Tanglish Nudge" if stuck), reveal it, rate Again/Hard/Good/Easy, then fix the warm-up snippet.',
      ta: 'Answer think pannitu Reveal pannunga (venum na Tanglish Nudge eduthukonga), apram rate pannunga.',
    },
    highlights: [
      { en: 'ts-fsrs memory scheduling', ta: 'ts-fsrs smart spaced recall' },
      { en: 'Optional Tanglish nudges', ta: 'Optional Tanglish nudges' },
      { en: 'Cold-start Python micro-repair', ta: 'Cold-start Python repair' },
    ],
  },
  {
    id: 'evidence-locker',
    view: 'evidence',
    target: 'tour-evidence-locker',
    chapter: { en: 'Evidence Locker', ta: 'Evidence Locker' },
    badge: { en: '18/19 • Interview Portfolio', ta: '18/19 • SDE-2 Career Portfolio' },
    title: {
      en: 'Evidence Locker: Auto-Compiled SDE-2 Portfolio',
      ta: 'Evidence Locker: Unga Engineering Portfolio',
    },
    whatAndWhy: {
      en: 'Every boss crisis resolved, bug diagnosed, outage postmortem, and RFC defended is logged automatically with real code proof and badges like "N+1 Slayer" or "Idempotency Guardian".',
      ta: 'Neenga fix panna bugs, solve panna outages, badges ellam automatic-aa code proof-oda inga save aagum — SDE-2 interviews-ku ready proof!',
    },
    howToUse: {
      en: 'Filter proof by category or click "Export Portfolio (.md)" to download a clean Markdown resume artifact anytime.',
      ta: 'Category filter panni paakalam, illana "Export Portfolio (.md)" click panni download pannalam.',
    },
    highlights: [
      { en: 'Proof-of-work badge shelf', ta: 'Proof-of-work badges' },
      { en: 'Auto-logged code mitigations', ta: 'Auto-logged bug & outage proof' },
      { en: '1-click .md portfolio export', ta: '1-click .md export' },
    ],
  },
  {
    id: 'settings-launchpad',
    view: 'settings',
    target: 'tour-settings-panel',
    chapter: { en: 'Settings & Launchpad', ta: 'Settings & Start!' },
    badge: { en: '19/19 • Privacy, Backup & Launch!', ta: '19/19 • Settings & Ready!' },
    title: {
      en: 'Settings, JSON Backup, Sage AI Key & Ready to Begin!',
      ta: 'Settings, JSON Backup, Sage AI & Start Pannalaam!',
    },
    whatAndWhy: {
      en: 'Customize Dark/Light theme, Tanglish, or Reduced Motion (static step cards), export/import your progress JSON anytime, and optionally add a browser-local Anthropic API key for Sage AI. No API key? All 3-tier hints, explanations, and tests still work 100% offline!',
      ta: 'Theme, Tanglish, Reduced Motion toggle pannalam, progress-a JSON backup edukalam. Optional-aa Sage AI key add pannalam — key illaanalum full app 100% offline-aa work aagum!',
    },
    howToUse: {
      en: 'You just toured every page and module of HearthOS! Click "1. Start Lesson 1 Now" below to begin your Kadai journey.',
      ta: 'HearthOS-oda ella pages & modules paarthuttom! Keela "1. Lesson 1 Start Pannalaam" click panni start pannunga!',
    },
    highlights: [
      { en: 'JSON Export / Import backup', ta: 'JSON Export / Import backup' },
      { en: 'Reduced-motion accessible mode', ta: 'Reduced-motion accessible mode' },
      { en: 'Browser-only BYOK Sage AI', ta: 'Browser-only BYOK Sage AI' },
    ],
  },
];
