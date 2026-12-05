import { useState, useCallback, useEffect, useRef } from 'react';
import { LocalStorageAdapter } from '../storage/local-storage';
import { createDefaultProfile, type LearnerProfile, type SaveResult } from '../storage/adapter';

const adapter = new LocalStorageAdapter();

export function useStorage() {
  const [profile, setProfile] = useState<LearnerProfile>(() => {
    return adapter.load() ?? createDefaultProfile();
  });
  const [quotaWarning, setQuotaWarning] = useState(false);
  const initialized = useRef(false);

  // Save on first load if no profile exists
  useEffect(() => {
    if (!initialized.current) {
      initialized.current = true;
      if (!adapter.load()) {
        adapter.save(profile);
      }
    }
  }, [profile]);

  const updateProfile = useCallback((updater: (prev: LearnerProfile) => LearnerProfile) => {
    setProfile((prev) => {
      const next = updater(prev);
      const result: SaveResult = adapter.save(next);
      if (result.quotaWarning) setQuotaWarning(true);
      return next;
    });
  }, []);

  const resetProfile = useCallback(() => {
    adapter.clear();
    const fresh = createDefaultProfile();
    adapter.save(fresh);
    setProfile(fresh);
    setQuotaWarning(false);
  }, []);

  return { profile, updateProfile, resetProfile, quotaWarning };
}
