import type { BilingualString } from '../types';

// All shell-level UI strings — never hardcode bare strings in components
export const ui = {
  // App names (HearthOS dock/tabs)
  appNames: {
    inbox: { en: 'Inbox & Sprint Board', ta: 'Inbox & Sprint Board' } satisfies BilingualString,
    simLab: { en: 'Simulation Lab', ta: 'Simulation Lab' } satisfies BilingualString,
    blueprint: { en: 'Blueprint Workbench', ta: 'Blueprint Workbench' } satisfies BilingualString,
    devIde: { en: 'Dev IDE & Terminal', ta: 'Dev IDE & Terminal' } satisfies BilingualString,
    telemetry: { en: 'Telemetry Console', ta: 'Telemetry Console' } satisfies BilingualString,
    constellation: { en: 'Skill Constellation', ta: 'Skill Constellation' } satisfies BilingualString,
    evidence: { en: 'Evidence Locker', ta: 'Evidence Locker' } satisfies BilingualString,
    mission: { en: 'Mission Studio', ta: 'Mission Studio' } satisfies BilingualString,
    standup: { en: 'Standup Queue', ta: 'Standup Queue' } satisfies BilingualString,
    settings: { en: 'Settings', ta: 'Settings' } satisfies BilingualString,
  },

  // Short dock / rail labels
  dockLabels: {
    dashboard: { en: 'Cockpit', ta: 'Cockpit' } satisfies BilingualString,
    mission: { en: 'Studio', ta: 'Studio' } satisfies BilingualString,
    inbox: { en: 'Ops Hub', ta: 'Ops Hub' } satisfies BilingualString,
    simLab: { en: 'Sim Lab', ta: 'Sim Lab' } satisfies BilingualString,
    blueprint: { en: 'Blueprint', ta: 'Blueprint' } satisfies BilingualString,
    devIde: { en: 'IDE', ta: 'IDE' } satisfies BilingualString,
    telemetry: { en: 'Telemetry', ta: 'Telemetry' } satisfies BilingualString,
    constellation: { en: 'Roadmap', ta: 'Roadmap' } satisfies BilingualString,
    evidence: { en: 'Evidence', ta: 'Evidence' } satisfies BilingualString,
    standup: { en: 'Standup', ta: 'Standup' } satisfies BilingualString,
  },

  // Curriculum Roadmap
  curriculum: {
    title: { en: 'Backend Quest Curriculum', ta: 'Backend Quest Curriculum' } satisfies BilingualString,
    subtitle: {
      en: '0 to 3+ YoE SDE-2 Mastery Map (13 Phases + Algorithm Arena)',
      ta: '0 la irundhu 3+ YoE SDE-2 Mastery Map (13 Phases + Algorithm Arena)',
    } satisfies BilingualString,
    buttonLabel: { en: 'Curriculum', ta: 'Curriculum' } satisfies BilingualString,
    viewCurriculum: { en: 'View Curriculum', ta: 'Curriculum Paaru' } satisfies BilingualString,
    campaignTab: { en: 'Backend Campaign (P0–P12)', ta: 'Backend Campaign (P0–P12)' } satisfies BilingualString,
    arenaTab: { en: 'Algorithm Arena (DSA)', ta: 'Algorithm Arena (DSA)' } satisfies BilingualString,
    searchPlaceholder: {
      en: 'Search 170+ nodes, topics, skills (e.g. FastAPI, SQL, Decorators)...',
      ta: 'Nodes, topics thedu (e.g. FastAPI, SQL, Decorators)...',
    } satisfies BilingualString,
    filterAll: { en: 'All Nodes', ta: 'Ella Nodes' } satisfies BilingualString,
    filterUnlocked: { en: 'Ready to Play', ta: 'Ready to Play' } satisfies BilingualString,
    filterMastered: { en: 'Mastered', ta: 'Mastered' } satisfies BilingualString,
    filterInProgress: { en: 'In Progress', ta: 'In Progress' } satisfies BilingualString,
    filterComingSoon: { en: 'Coming in Roadmap', ta: 'Roadmap-la Varum' } satisfies BilingualString,
    launchMission: { en: 'Start Mission', ta: 'Mission Start' } satisfies BilingualString,
    reviewMission: { en: 'Review Mission', ta: 'Review Pannu' } satisfies BilingualString,
    viewConstellation: { en: 'Star Constellation Map', ta: 'Star Constellation Map' } satisfies BilingualString,
    expandAll: { en: 'Expand All', ta: 'Ellaam Expand' } satisfies BilingualString,
    collapseAll: { en: 'Collapse All', ta: 'Ellaam Collapse' } satisfies BilingualString,
    bossTitle: { en: 'Phase Boss Battle', ta: 'Phase Boss Battle' } satisfies BilingualString,
    kadaiSpine: { en: 'Kadai Evolution', ta: 'Kadai Evolution' } satisfies BilingualString,
    prereqTitle: { en: 'Prerequisites', ta: 'Munnadi Thevai' } satisfies BilingualString,
    targetYoE: { en: 'Target YoE', ta: 'Target YoE' } satisfies BilingualString,
  },

  // Status bar
  statusBar: {
    rank: { en: 'Rank', ta: 'Rank' } satisfies BilingualString,
    xp: { en: 'XP', ta: 'XP' } satisfies BilingualString,
    streak: { en: 'Streak', ta: 'Streak' } satisfies BilingualString,
    settings: { en: 'Settings', ta: 'Settings' } satisfies BilingualString,
  },

  // Ranks
  ranks: {
    intern: { en: 'Intern', ta: 'Intern' } satisfies BilingualString,
    junior: { en: 'Junior Backend Dev', ta: 'Junior Backend Dev' } satisfies BilingualString,
    sde1: { en: 'SDE-1', ta: 'SDE-1' } satisfies BilingualString,
    seniorTrack: { en: 'Senior Track', ta: 'Senior Track' } satisfies BilingualString,
    sde2Ready: { en: 'SDE-2 Ready', ta: 'SDE-2 Ready' } satisfies BilingualString,
  },

  // Dashboard
  dashboard: {
    welcome: { en: 'Welcome to HearthOS', ta: 'HearthOS ku vanakkam!' } satisfies BilingualString,
    welcomeBack: { en: 'Welcome back, Engineer', ta: 'Welcome back, Engineer!' } satisfies BilingualString,
    tagline: { en: 'You can do it.', ta: 'Unnaala mudiyum.' } satisfies BilingualString,
    currentPhase: { en: 'Current Phase', ta: 'Current Phase' } satisfies BilingualString,
    nodesCompleted: { en: 'Nodes Mastered', ta: 'Nodes Mastered' } satisfies BilingualString,
    dailyGoal: { en: 'Daily Goal', ta: 'Daily Goal' } satisfies BilingualString,
    resume: { en: 'Resume Mission', ta: 'Mission continue pannalaam' } satisfies BilingualString,
    startMission: { en: 'Start Mission', ta: 'Mission start pannalaam' } satisfies BilingualString,
    startJourney: { en: 'Start Your Journey', ta: 'Un journey-ya start pannalaam' } satisfies BilingualString,
    morningRecall: { en: 'Morning Standup Recall', ta: 'Morning Standup Recall' } satisfies BilingualString,
  },

  // Kadai Status Card
  kadai: {
    title: { en: 'Kadai Status', ta: 'Kadai Status' } satisfies BilingualString,
    stages: {
      'cli-script': {
        label: { en: 'CLI Script', ta: 'CLI Script' } satisfies BilingualString,
        description: { en: 'Local Python CLI — your first shop', ta: 'Local Python CLI — un mudhal kadai' } satisfies BilingualString,
      },
      'raw-http': {
        label: { en: 'Raw HTTP', ta: 'Raw HTTP' } satisfies BilingualString,
        description: { en: 'Manual HTTP handling — feel why frameworks exist', ta: 'Manual HTTP handling — framework yenadhu nu puriyum' } satisfies BilingualString,
      },
      'fastapi': {
        label: { en: 'FastAPI REST', ta: 'FastAPI REST' } satisfies BilingualString,
        description: { en: 'Production REST API with FastAPI', ta: 'Production REST API — FastAPI la' } satisfies BilingualString,
      },
      'sqlite-sqlalchemy': {
        label: { en: 'SQLite + SQLAlchemy', ta: 'SQLite + SQLAlchemy' } satisfies BilingualString,
        description: { en: 'Relational database with ORM', ta: 'Relational database ORM odhu' } satisfies BilingualString,
      },
      'django': {
        label: { en: 'Django + DRF', ta: 'Django + DRF' } satisfies BilingualString,
        description: { en: 'Django rebuild with DRF', ta: 'Django la rebuild panniduvom' } satisfies BilingualString,
      },
      'auth-multi-role': {
        label: { en: 'Auth & Multi-Role', ta: 'Auth & Multi-Role' } satisfies BilingualString,
        description: { en: 'Hardened multi-role authentication', ta: 'Multi-role auth — secure aakkiduvom' } satisfies BilingualString,
      },
      'tested': {
        label: { en: 'Tested (85%+)', ta: 'Tested (85%+)' } satisfies BilingualString,
        description: { en: '85%+ meaningful test coverage', ta: '85%+ test coverage — quality first' } satisfies BilingualString,
      },
      'async-cached': {
        label: { en: 'Async + Cache', ta: 'Async + Cache' } satisfies BilingualString,
        description: { en: 'Async workers, Redis cache, payment webhooks', ta: 'Async workers, Redis cache, payment webhooks' } satisfies BilingualString,
      },
      'containerized': {
        label: { en: 'Containerized CI/CD', ta: 'Containerized CI/CD' } satisfies BilingualString,
        description: { en: 'Docker + CI/CD + Observability', ta: 'Docker + CI/CD + Observability' } satisfies BilingualString,
      },
      'clean-ai': {
        label: { en: 'Clean Arch + AI', ta: 'Clean Arch + AI' } satisfies BilingualString,
        description: { en: 'Clean architecture with AI shopping assistant', ta: 'Clean architecture + AI Shopping Assistant' } satisfies BilingualString,
      },
      'distributed': {
        label: { en: 'Distributed Scale', ta: 'Distributed Scale' } satisfies BilingualString,
        description: { en: 'Multi-region distributed system', ta: 'Multi-region distributed system' } satisfies BilingualString,
      },
    },
    health: {
      healthy: { en: 'Healthy', ta: 'Healthy' } satisfies BilingualString,
      warning: { en: 'Warning', ta: 'Warning' } satisfies BilingualString,
      incident: { en: 'Incident', ta: 'Incident' } satisfies BilingualString,
    },
  },

  // Settings
  settings: {
    title: { en: 'Settings', ta: 'Settings' } satisfies BilingualString,
    language: { en: 'Language', ta: 'Mozhi' } satisfies BilingualString,
    languageToggle: { en: 'Switch to Tanglish', ta: 'English ku maaru' } satisfies BilingualString,
    dataExport: { en: 'Export Progress', ta: 'Progress export pannu' } satisfies BilingualString,
    dataImport: { en: 'Import Progress', ta: 'Progress import pannu' } satisfies BilingualString,
    reducedMotion: { en: 'Reduced Motion', ta: 'Reduced Motion' } satisfies BilingualString,
    sageApiKey: { en: 'Sage AI Mentor (API Key)', ta: 'Sage AI Mentor (API Key)' } satisfies BilingualString,
    sageApiKeyPlaceholder: { en: 'Enter your Anthropic API key (optional)', ta: 'Un Anthropic API key poddu (optional)' } satisfies BilingualString,
    privacyPromise: {
      en: 'Your API key stays strictly in your browser\'s localStorage. It is never sent to any server except api.anthropic.com. No logging, no proxy.',
      ta: 'Un API key un browser-la mattum dhaan irukku. api.anthropic.com thavira vera engayum anuppala. No logging, no proxy.',
    } satisfies BilingualString,
    exportSuccess: { en: 'Progress exported successfully!', ta: 'Progress export aaiduchu!' } satisfies BilingualString,
    importSuccess: { en: 'Progress imported successfully!', ta: 'Progress import aaiduchu!' } satisfies BilingualString,
    importError: { en: 'Invalid progress file. Please check and try again.', ta: 'File sariyilla. Check pannu, try again pannu.' } satisfies BilingualString,
    quotaWarning: {
      en: 'Storage is almost full. Export your progress to a file to avoid data loss.',
      ta: 'Storage niraiya irukku. Data pogathaapadi progress export pannu.',
    } satisfies BilingualString,
  },

  // Common
  common: {
    close: { en: 'Close', ta: 'Close' } satisfies BilingualString,
    back: { en: 'Back', ta: 'Back' } satisfies BilingualString,
    next: { en: 'Next', ta: 'Next' } satisfies BilingualString,
    save: { en: 'Save', ta: 'Save' } satisfies BilingualString,
    cancel: { en: 'Cancel', ta: 'Cancel' } satisfies BilingualString,
    loading: { en: 'Loading...', ta: 'Loading...' } satisfies BilingualString,
    comingSoon: { en: 'Coming in your journey', ta: 'Un journey-la varum' } satisfies BilingualString,
  },

  // Toast messages
  toast: {
    saved: { en: 'Progress saved', ta: 'Progress save aaiduchu' } satisfies BilingualString,
    error: { en: 'Something went wrong', ta: 'Oru problem vandhuduchu' } satisfies BilingualString,
  },
} as const;
