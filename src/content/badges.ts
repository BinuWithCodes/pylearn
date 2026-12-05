import type { BadgeDef } from '../engine/gamification/types';

export const ALL_BADGES: BadgeDef[] = [
  {
    id: 'badge-n1-slayer',
    name: {
      en: 'N+1 Slayer',
      ta: 'N+1 Slayer (Query Optimizer)',
    },
    description: {
      en: 'Eliminated N+1 query loop explosion by using SQL joins and eager preloading.',
      ta: 'Loop kulla query potu server slow aagaama, SQL join moolama solve pannadhu.',
    },
    category: 'performance',
    iconName: 'Zap',
  },
  {
    id: 'badge-migration-survivor',
    name: {
      en: 'Migration Survivor',
      ta: 'Migration Survivor (Zero Downtime)',
    },
    description: {
      en: 'Migrated live orders storage from JSON files to relational SQLite without losing a single checkout.',
      ta: 'JSON file-la irundha orders data-va SQLite-ku zero downtime-la migrate pannadhu.',
    },
    category: 'architecture',
    iconName: 'Database',
  },
  {
    id: 'badge-idempotency-guardian',
    name: {
      en: 'Idempotency Guardian',
      ta: 'Idempotency Guardian (Double-Spend Shield)',
    },
    description: {
      en: 'Prevented double-spend payment races by enforcing unique idempotency keys in checkout.',
      ta: 'Network retry aagumbodhu customer-kitta rendu thadava kaasu edukkaama thaduthadhu.',
    },
    category: 'architecture',
    iconName: 'ShieldCheck',
  },
  {
    id: 'badge-outage-hero',
    name: {
      en: 'Outage Hero',
      ta: 'Outage Hero (2 a.m. Crisis Mitigator)',
    },
    description: {
      en: 'Triaged 100x traffic spike, isolated saturated connection pools, and shipped a blameless postmortem.',
      ta: 'Diwali sale crash aagumbodhu server-a kaappathi blameless postmortem eludhina dhu.',
    },
    category: 'debugging',
    iconName: 'Activity',
  },
  {
    id: 'badge-zeroday-defender',
    name: {
      en: 'ZeroDay Defender',
      ta: 'ZeroDay Defender (Security Hardener)',
    },
    description: {
      en: 'Patched payload injection flaws and hardened API route authentication against malicious probes.',
      ta: 'Payload injection matrum auth bypass flaws kandupudichu security patch panna dhu.',
    },
    category: 'security',
    iconName: 'Lock',
  },
  {
    id: 'badge-conflict-resolver',
    name: {
      en: 'Conflict Resolver',
      ta: 'Conflict Resolver (Git Rescuer)',
    },
    description: {
      en: 'Resolved every Git merge conflict marker cleanly without losing teammates\' production config edits.',
      ta: 'Teammates edits loss aagama ella Git merge conflicts-um clean-aa resolve pannadhu.',
    },
    category: 'debugging',
    iconName: 'GitMerge',
  },
  {
    id: 'badge-http-tamer',
    name: {
      en: 'HTTP Timeout Tamer',
      ta: 'HTTP Timeout Tamer (Wire Protocol Fixer)',
    },
    description: {
      en: 'Diagnosed blocking raw HTTP loops and restored clean keep-alive/timeout handling under load.',
      ta: 'Raw HTTP blocking timeout bugs trace panni load-la server-a rescue pannadhu.',
    },
    category: 'performance',
    iconName: 'Zap',
  },
];
