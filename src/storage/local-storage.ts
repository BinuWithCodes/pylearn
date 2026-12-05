import {
  createDefaultProfile,
  INITIAL_VIRTUAL_REPO,
  type LearnerProfile,
  type SaveResult,
  type StorageAdapter,
} from './adapter';
import { normalizeMasteryScore, rankFromXP } from '../engine/gamification/profile-progression';

const STORAGE_KEY = 'hearthOS-profile';
const QUOTA_WARNING_THRESHOLD = 0.9; // Warn at 90% of estimated 5MB

function estimateUsage(): number {
  try {
    let total = 0;
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key) {
        total += key.length + (localStorage.getItem(key)?.length ?? 0);
      }
    }
    return total * 2; // UTF-16 = 2 bytes per char
  } catch {
    return 0;
  }
}

function isQuotaNearFull(): boolean {
  const used = estimateUsage();
  const limit = 5 * 1024 * 1024; // 5MB typical
  return used / limit > QUOTA_WARNING_THRESHOLD;
}

function validateProfile(data: unknown): data is LearnerProfile {
  if (!data || typeof data !== 'object') return false;
  const p = data as Record<string, unknown>;
  return (
    typeof p.id === 'string' &&
    typeof p.displayName === 'string' &&
    typeof p.rank === 'string' &&
    typeof p.xp === 'number' &&
    typeof p.streak === 'number' &&
    typeof p.currentPhase === 'string' &&
    typeof p.createdAt === 'string'
  );
}

function migrateProfile(raw: LearnerProfile): LearnerProfile {
  const defaults = createDefaultProfile();
  const normalizedProgress: LearnerProfile['nodeProgress'] = {};
  for (const [nodeId, prog] of Object.entries(raw.nodeProgress ?? {})) {
    normalizedProgress[nodeId] = {
      ...prog,
      masteryScore: normalizeMasteryScore(prog.masteryScore ?? 0),
    };
  }

  const xp = typeof raw.xp === 'number' ? raw.xp : 0;

  return {
    ...defaults,
    ...raw,
    rank: rankFromXP(xp),
    lastStreakDate: raw.lastStreakDate ?? null,
    nodeProgress: normalizedProgress,
    earnedBadges: Array.isArray(raw.earnedBadges) ? raw.earnedBadges : [],
    evidenceLog: Array.isArray(raw.evidenceLog) ? raw.evidenceLog : [],
    fsrsCards: Array.isArray(raw.fsrsCards) ? raw.fsrsCards : [],
    coldStartCompletedIds: Array.isArray(raw.coldStartCompletedIds) ? raw.coldStartCompletedIds : [],
    completedCrisisIds: Array.isArray(raw.completedCrisisIds) ? raw.completedCrisisIds : [],
    ticketStates: raw.ticketStates && typeof raw.ticketStates === 'object' ? raw.ticketStates : {},
    virtualRepo:
      raw.virtualRepo && typeof raw.virtualRepo === 'object'
        ? { ...INITIAL_VIRTUAL_REPO, ...raw.virtualRepo }
        : { ...INITIAL_VIRTUAL_REPO },
    focusSessionsCompleted: typeof raw.focusSessionsCompleted === 'number' ? raw.focusSessionsCompleted : 0,
    activeFocusUntil: raw.activeFocusUntil ?? null,
    settings: {
      ...defaults.settings,
      ...(raw.settings ?? {}),
      theme: raw.settings?.theme === 'light' ? 'light' : 'dark',
    },
  };
}

export class LocalStorageAdapter implements StorageAdapter {
  load(): LearnerProfile | null {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed: unknown = JSON.parse(raw);
      if (validateProfile(parsed)) return migrateProfile(parsed);
      return null;
    } catch {
      return null;
    }
  }

  save(profile: LearnerProfile): SaveResult {
    const updated = { ...profile, lastActiveAt: new Date().toISOString() };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return { success: true, quotaWarning: isQuotaNearFull() };
    } catch (e: unknown) {
      if (e instanceof DOMException && e.name === 'QuotaExceededError') {
        return { success: false, quotaWarning: true };
      }
      return { success: false, quotaWarning: false };
    }
  }

  exportJSON(): string {
    const profile = this.load();
    return JSON.stringify(profile ?? createDefaultProfile(), null, 2);
  }

  importJSON(json: string): LearnerProfile {
    const parsed: unknown = JSON.parse(json);
    if (!validateProfile(parsed)) {
      throw new Error('Invalid profile data');
    }
    const migrated = migrateProfile(parsed);
    this.save(migrated);
    return migrated;
  }

  clear(): void {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }
}
