import type { BilingualString } from '../../i18n/types';

export type RankTier =
  | 'Intern'
  | 'Junior Backend Dev'
  | 'SDE-1'
  | 'Senior Track'
  | 'SDE-2 Ready (3+ YoE)';

export interface RankInfo {
  tier: RankTier;
  minXP: number;
  maxXP: number;
  nextTier?: RankTier;
  badge: string;
  description: BilingualString;
}

export type BadgeCategory = 'architecture' | 'debugging' | 'performance' | 'security' | 'testing';

export interface BadgeDef {
  id: string;
  name: BilingualString;
  description: BilingualString;
  category: BadgeCategory;
  iconName: string;
  unlockedAt?: string; // ISO date
}

export type EvidenceCategory =
  | 'bug-fix'
  | 'outage-postmortem'
  | 'architecture-rfc'
  | 'code-review'
  | 'performance-benchmark';

export interface EvidenceEntry {
  id: string;
  title: BilingualString;
  category: EvidenceCategory;
  timestamp: string;
  phaseId: string;
  impactSummary: BilingualString;
  technicalProof: string; // Code snippet, test outcome, or query plan
  skillsTags: string[];
}
