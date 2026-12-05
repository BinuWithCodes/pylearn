import type { ConceptNode, PhaseId, TrackId } from '../types';

export function createPreviewNode(
  id: string,
  phase: PhaseId,
  titleEn: string,
  titleTa: string,
  kadaiTieIn: string,
  tags: string[],
  previewSummaryEn: string,
  previewSummaryTa: string,
  track: TrackId = 'campaign',
  subtopics: string[] = [],
  prerequisites: string[] = []
): ConceptNode {
  const topicList = subtopics.length > 0 ? subtopics : tags.slice(0, 5);
  const topicSummary = topicList.join(' • ');
  const primarySkill = topicList[0] ?? titleEn;
  const secondarySkill = topicList[1] ?? tags[0] ?? 'production-rigor';

  return {
    id,
    phase,
    track,
    title: { en: titleEn, ta: titleTa },
    estimatedMinutes: 30,
    kadaiTieIn,
    prerequisites,
    tags,
    playFirstHook: {
      engine: 'interactive-preview',
      prompt: {
        en: `Syllabus & Architecture Preview (${phase}): ${titleEn}. Scope covered: ${topicSummary}.`,
        ta: `${phase} Syllabus Preview (${titleTa}): Indha module-la ${topicSummary} end-to-end cover aagum.`,
      },
      initialSnippet: `# ${phase} End-to-End Syllabus Spec: ${titleEn}\n# Kadai Milestone: ${kadaiTieIn}\nSKILLS = ${JSON.stringify(topicList)}\nprint("Loaded ${phase} competency spec:", len(SKILLS), "topics")`,
    },
    concept: {
      plain: { en: previewSummaryEn, ta: previewSummaryTa },
      analogy: {
        en: `At ${phase}, Hearthstack Labs relies on ${primarySkill} and ${secondarySkill} so Kadai handles real production traffic safely.`,
        ta: `${phase} stage-la Kadai production-la safe-aa run aaga ${primarySkill} matrum ${secondarySkill} mukkiyamaana foundation.`,
      },
      tanglishCard: {
        en: `End-to-End Topics: ${topicSummary}. Tie-in: ${kadaiTieIn}`,
        ta: `Syllabus Topics: ${topicSummary}. Kadai-la idhu epdi use aagudhu: ${kadaiTieIn}`,
      },
      cheatSheet: topicList.slice(0, 5).map((item, idx) => ({
        term: item,
        fullForm: `${phase} Core Competency #${idx + 1}`,
        meaning: `${titleEn} — applied in Kadai: ${kadaiTieIn}`,
        badge: phase,
      })),
      tinkerSnippet: `syllabus = {\n    "phase": "${phase}",\n    "module": "${titleEn}",\n    "topics": ${JSON.stringify(topicList)},\n}\nprint(syllabus["module"], "->", len(syllabus["topics"]), "topics")`,
    },
    predictOutput: {
      snippet: `competencies = ${JSON.stringify(topicList.slice(0, 3))}\nprint(f"${phase}: {len(competencies)} core topics anchored to Kadai")`,
      question: {
        en: `Which competency area anchors this ${phase} Kadai deliverable ("${kadaiTieIn}")?`,
        ta: `Indha ${phase} Kadai mission-kku primary competency edhu?`,
      },
      options: [
        { en: `${primarySkill} + ${secondarySkill}`, ta: `${primarySkill} & ${secondarySkill} patterns` },
        { en: 'Ad-hoc manual print statements only', ta: 'Manual print statements mattum' },
      ],
      answer: 0,
      feedback: {
        en: `Spot on — mastering ${topicSummary} directly unlocks "${kadaiTieIn}".`,
        ta: `Sari! ${topicSummary} kathukitta Kadai milestone clean-aa complete aagum.`,
      },
    },
    workedExample: {
      title: { en: `${titleEn} — Production Spec & Pattern`, ta: `${titleTa} — Production Pattern` },
      code: `# Phase ${phase} End-to-End Implementation Spec\n# Kadai Deliverable: ${kadaiTieIn}\nREQUIRED_TOPICS = ${JSON.stringify(topicList, null, 2)}\nprint("Verified spec:", len(REQUIRED_TOPICS))`,
      steps: [
        {
          line: 3,
          explanation: {
            en: `This mission builds end-to-end fluency in: ${topicSummary}.`,
            ta: `Indha mission-la ${topicSummary} full-aa practice pannuvenga.`,
          },
        },
      ],
    },
    parsons: {
      prompt: {
        en: `Order the engineering workflow for ${titleEn}.`,
        ta: `${titleTa} engineering workflow-a sequence-la vainga.`,
      },
      scrambledBlocks: [
        { id: 'pv2', code: `apply_pattern("${primarySkill}")` },
        { id: 'pv3', code: `verify_kadai_sla("${phase}")` },
        { id: 'pv1', code: `spec = load_syllabus("${id}")` },
      ],
      canonicalOrder: ['pv1', 'pv2', 'pv3'],
    },
    gap: {
      prompt: { en: `Verify the phase milestone tag for ${titleEn}.`, ta: 'Phase milestone label verify pannunga.' },
      starterCode: `current_phase = ___BLANK_1___`,
      solutionCode: `current_phase = "${phase}"`,
      blanks: [{ id: 'b1', placeholder: 'phase code', expected: `"${phase}"` }],
    },
    freeCode: {
      starter: `def milestone_topics() -> list[str]:\n    return ${JSON.stringify(topicList)}\n\nprint(milestone_topics())`,
      solution: `def milestone_topics() -> list[str]:\n    return ${JSON.stringify(topicList)}\n\nprint(milestone_topics())`,
      hints: [
        { en: `Inspect the listed syllabus topics for ${phase}: ${topicSummary}.`, ta: `Syllabus topics paaru: ${topicSummary}.` },
        { en: `Connect each topic to the Kadai deliverable: ${kadaiTieIn}.`, ta: `Kadai tie-in: ${kadaiTieIn}.` },
        { en: 'Click Run to execute the syllabus summary check.', ta: 'Run press panni output check pannunga.' },
      ],
      visibleTests: `assert len(milestone_topics()) >= 1`,
    },
    explainItBack: {
      prompt: {
        en: `Explain how ${titleEn} (${topicSummary}) strengthens Kadai at ${phase}.`,
        ta: `${phase}-la Kadai scale aaga ${titleTa} epdi help pannudhu nu explain pannunga.`,
      },
      rubricModelAnswer: {
        en: `${titleEn} applies ${topicSummary} to deliver: ${kadaiTieIn}.`,
        ta: `${titleTa} (${topicSummary}) use panni Kadai-la "${kadaiTieIn}" achieve panrom.`,
      },
      keyPoints: [
        { en: `Covers ${primarySkill} & ${secondarySkill} cleanly`, ta: `${primarySkill} matrum ${secondarySkill} clarity` },
        { en: `Production impact on Kadai: ${kadaiTieIn}`, ta: `Kadai production impact` },
      ],
    },
    masteryCheck: {
      passMark: 0.85,
      challenge: {
        prompt: {
          en: `What production goal does "${titleEn}" satisfy in the ${phase} syllabus?`,
          ta: `${phase} syllabus-la "${titleTa}" entha production goal-a satisfy pannudhu?`,
        },
        snippet: `deliverable = "${kadaiTieIn}"`,
        options: [
          { en: kadaiTieIn, ta: kadaiTieIn },
          { en: 'Bypass tests and deploy straight to prod without monitoring', ta: 'Tests skip panni prod deploy panradhu' },
        ],
        answer: 0,
        explanation: {
          en: `Every ${phase} milestone targets concrete production reliability: ${kadaiTieIn}.`,
          ta: `Every ${phase} milestone production quality target pannudhu: ${kadaiTieIn}.`,
        },
      },
    },
    fsrsCard: {
      front: { en: `${phase} (${titleEn}): What is the core Kadai objective?`, ta: `${phase} (${titleTa}) core Kadai goal enna?` },
      back: { en: `${kadaiTieIn} [${topicSummary}]`, ta: `${kadaiTieIn} [${topicSummary}]` },
    },
    notYet: {
      altExplanation: {
        en: `Focus on how ${primarySkill} solves the bottleneck in: ${kadaiTieIn}.`,
        ta: `${primarySkill} epdi Kadai problem solve pannudhu nu yosinga.`,
      },
    },
  };
}

export const PREVIEW_NODES: Record<string, ConceptNode> = {
  'p4-relational-modeling': createPreviewNode(
    'p4-relational-modeling',
    'P4',
    'Databases, SQL & Transactions',
    'Databases, SQL & Transactions — Safe Data Storage',
    'Migrate Kadai orders.json to SQLite & PostgreSQL with ACID transaction guarantees.',
    ['sql', 'acid', 'indexes', 'b-tree', 'transactions', 'locks'],
    'Store Kadai orders in proper database tables instead of plain files so two simultaneous checkouts can never double-sell the last item, and searches stay fast using B-Tree indexes.',
    'Simple text file-la orders save pannaama real Database tables-la store pannuvom — ore nerathula 2 customers last item buy pannaalum double-sell aagaadhu, B-Tree index search-a super fast aakkum.'
  ),
  'p5-django-architecture': createPreviewNode(
    'p5-django-architecture',
    'P5',
    'Django & DRF Mastery',
    'Django & DRF — Batteries-Included Web Framework',
    'Rebuild Kadai in Django MTV architecture with ORM optimizations and Admin console.',
    ['django', 'drf', 'orm', 'select-related', 'prefetch-related'],
    'Learn Django, the all-in-one Python web toolkit that comes with a ready-made Admin panel, safe database helpers, and DRF APIs — and avoid hidden slow database loops (N+1 queries).',
    'Django na Admin panel, database helpers ellam ready-made-aa kedaikkira Python framework! Idhula slow database loops (N+1 queries) varaama fast APIs build panna kaththupom.'
  ),
  'p6-auth-tokens': createPreviewNode(
    'p6-auth-tokens',
    'P6',
    'Security, Auth & Red-Team',
    'Security & Auth — Passwords, JWT & Protecting Kadai',
    'Secure Kadai with Argon2 password hashing, JWT rotation, OAuth2 PKCE, and RBAC.',
    ['security', 'jwt', 'oauth2', 'argon2', 'rbac', 'owasp'],
    'Keep customer passwords safe (never store plain passwords!), verify who is logged in using Sessions or JWT tokens, and block common hacker tricks like SQL injection.',
    'Customer passwords-a plain text-aa save pannaama hash panni lock pannuvom. Login tokens (JWT/Sessions) vechu buyer vs seller roles protect panni hacker attacks block pannuvom.'
  ),
  'p7-pytest-pyramid': createPreviewNode(
    'p7-pytest-pyramid',
    'P7',
    'Testing, Quality & Refactoring',
    'Testing & Refactoring — Automated Safety Nets',
    'Retrofit Kadai backend to 85%+ pytest coverage with contract tests and strict mypy.',
    ['pytest', 'tdd', 'fixtures', 'mocks', 'mypy', 'ruff'],
    'Write automated pytest checks that verify every Kadai feature in seconds before shipping, so you can clean up messy legacy code confidently without breaking anything.',
    'Code change pannumbodhu pazhaiya features break aagama irukka automated `pytest` safety checks ezhudhuvom — idhu 85%+ confidence tharum.'
  ),
  'p8-asyncio-event-loop': createPreviewNode(
    'p8-asyncio-event-loop',
    'P8',
    'Async, Caching, Queues & Payments',
    'Async, Caching & Queues — Handling Busy Traffic',
    'Add Redis cache-aside, Celery background queues, and resilient payment webhooks to Kadai.',
    ['asyncio', 'redis', 'celery', 'rabbitmq', 'payments', 'idempotency'],
    'Use async Python so the server never freezes while waiting on slow calls, cache hot data in Redis, run heavy work in background queues, and make payments safe against duplicate retries.',
    'Server wait panni freeze aagaama `asyncio` use pannuvom; adikkadi thevai padra data-va Redis memory-la save pannuvom; payment retries-la double charge aagaama idempotency poduvom.'
  ),
  'p9-docker-compose': createPreviewNode(
    'p9-docker-compose',
    'P9',
    'Docker, CI/CD & Observability',
    'Docker, CI/CD & Logs — Shipping & Monitoring Live Apps',
    'Containerize Kadai into multi-stage Docker builds with GitHub Actions CI/CD and Prometheus metrics.',
    ['docker', 'cicd', 'prometheus', 'opentelemetry', 'gunicorn', 'nginx'],
    'Package Kadai in a Docker container so it runs identically on your laptop and in the cloud, automate checks on every push (CI/CD), and read logs/metrics when a 2 a.m. bug happens.',
    '"En laptop-la work aachu, server-la illa" problem varaama Docker box-la app pack pannuvom. Auto-testing (CI/CD) + server health logs vechu 2 a.m. crash-ayum easy-aa fix panlam.'
  ),
  'p10-clean-architecture': createPreviewNode(
    'p10-clean-architecture',
    'P10',
    'Clean Architecture & AI Backends',
    'Clean Architecture & AI — Organizing Big Codebases',
    'Refactor Kadai into Hexagonal Architecture and integrate an AI Shopping Assistant with SSE streaming.',
    ['clean-architecture', 'hexagonal', 'llm-api', 'sse', 'circuit-breaker', 'rag'],
    'Split growing code into clean layers (web routes, business rules, database storage) so changes stay painless, and build a safe AI Shopping Assistant with timeouts and fallbacks.',
    'Code perusaagumbodhu kulambama irukka clean layers-aa pirippom. Koodave timeout & safety fallback-oda Kadai-kku oru AI Shopping Assistant connect pannuvom.'
  ),
  'p11-system-design': createPreviewNode(
    'p11-system-design',
    'P11',
    'Distributed System Design',
    'System Design — Surviving 100x Diwali Flash Sales',
    'Scale Kadai to survive the 100x Diwali Flash Sale with load balancers, DB sharding, and CDNs.',
    ['system-design', 'sharding', 'replication', 'load-balancing', 'cap-theorem', 'cdn'],
    'Learn how giant apps handle millions of users at once: spreading traffic across servers (Load Balancers), copying/splitting databases (Replication & Sharding), and serving static files via CDNs.',
    'Diwali sale appo 100x kootam vandhaalum server crash aagaama Load Balancer, Database copies (Replication), Splitting (Sharding) ellam epdi design panradhu nu kaththupom.'
  ),
  'p12-sde2-defense': createPreviewNode(
    'p12-sde2-defense',
    'P12',
    'Capstones & SDE-2 Defense',
    'Capstone & Promotion — Ready for SDE-2 Interviews',
    'Defend Kadai\'s architecture RFC and incident postmortems in a simulated Staff Engineer review.',
    ['sde2-interview', 'rfc', 'postmortem', 'architecture-defense', 'portfolio'],
    'Bring together everything you built for Kadai, practice real-world system design and incident storytelling from your Evidence Locker, and earn your SDE-2 Ready rank.',
    'Idhuvaraikkum Kadai-la neenga solve panna real bugs & architecture choices-a Evidence Locker-la irundhu eduthu Staff Engineer interview-la defend panni SDE-2 Ready aaguvenga!'
  ),
};
