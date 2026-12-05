import { describe, it, expect, beforeEach } from 'vitest';
import { LocalStorageAdapter } from '../storage/local-storage';
import { createDefaultProfile } from '../storage/adapter';

describe('StorageAdapter & Local Storage Persistence', () => {
  let adapter: LocalStorageAdapter;

  beforeEach(() => {
    localStorage.clear();
    adapter = new LocalStorageAdapter();
  });

  it('loads null when storage is empty', () => {
    expect(adapter.load()).toBeNull();
  });

  it('saves and loads a valid learner profile', () => {
    const profile = createDefaultProfile();
    profile.xp = 150;
    profile.streak = 5;

    const result = adapter.save(profile);
    expect(result.success).toBe(true);

    const loaded = adapter.load();
    expect(loaded).not.toBeNull();
    expect(loaded?.xp).toBe(150);
    expect(loaded?.streak).toBe(5);
    expect(loaded?.rank).toBe('intern');
  });

  it('exports and imports valid JSON profile', () => {
    const profile = createDefaultProfile();
    profile.xp = 420;
    adapter.save(profile);

    const json = adapter.exportJSON();
    expect(typeof json).toBe('string');
    expect(json).toContain('"xp": 420');

    adapter.clear();
    expect(adapter.load()).toBeNull();

    const imported = adapter.importJSON(json);
    expect(imported.xp).toBe(420);
    expect(adapter.load()?.xp).toBe(420);
  });

  it('rejects invalid JSON on import', () => {
    expect(() => adapter.importJSON('{"not": "a profile"}')).toThrow('Invalid profile data');
  });
});
