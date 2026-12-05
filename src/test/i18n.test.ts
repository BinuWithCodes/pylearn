import { describe, it, expect, beforeEach } from 'vitest';
import { t } from '../i18n/language-core';
import { ui } from '../i18n/strings/ui';
import type { BilingualString } from '../i18n/types';

describe('Bilingual Tanglish System (i18n)', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('translates English correctly', () => {
    const pair: BilingualString = { en: 'Hello World', ta: 'Vanakkam World' };
    expect(t(pair, 'en')).toBe('Hello World');
  });

  it('translates Tanglish correctly', () => {
    const pair: BilingualString = { en: 'Hello World', ta: 'Vanakkam World' };
    expect(t(pair, 'ta')).toBe('Vanakkam World');
  });

  it('provides all 7 app names with bilingual strings', () => {
    expect(ui.appNames.inbox.en).toBeTruthy();
    expect(ui.appNames.inbox.ta).toBeTruthy();
    expect(ui.appNames.simLab.en).toBeTruthy();
    expect(ui.appNames.simLab.ta).toBeTruthy();
    expect(ui.appNames.blueprint.en).toBeTruthy();
    expect(ui.appNames.blueprint.ta).toBeTruthy();
    expect(ui.appNames.devIde.en).toBeTruthy();
    expect(ui.appNames.devIde.ta).toBeTruthy();
    expect(ui.appNames.telemetry.en).toBeTruthy();
    expect(ui.appNames.telemetry.ta).toBeTruthy();
    expect(ui.appNames.constellation.en).toBeTruthy();
    expect(ui.appNames.constellation.ta).toBeTruthy();
    expect(ui.appNames.evidence.en).toBeTruthy();
    expect(ui.appNames.evidence.ta).toBeTruthy();
  });

  it('provides Kadai stage definitions with bilingual copy', () => {
    expect(ui.kadai.stages['cli-script'].label.en).toBe('CLI Script');
    expect(ui.kadai.stages['cli-script'].label.ta).toBe('CLI Script');
    expect(ui.kadai.stages['cli-script'].description.ta).toContain('mudhal kadai');
  });

  it('verifies that every single leaf string in the ui dictionary is a non-empty { en, ta } pair', () => {
    function validateLeafs(obj: unknown, pathStr = 'ui') {
      if (!obj || typeof obj !== 'object') {
        throw new Error(`Invalid non-object node at ${pathStr}`);
      }
      const record = obj as Record<string, unknown>;
      if ('en' in record && 'ta' in record) {
        expect(typeof record.en).toBe('string');
        expect(typeof record.ta).toBe('string');
        expect((record.en as string).trim().length).toBeGreaterThan(0);
        expect((record.ta as string).trim().length).toBeGreaterThan(0);
        return;
      }
      for (const [key, value] of Object.entries(record)) {
        validateLeafs(value, `${pathStr}.${key}`);
      }
    }

    validateLeafs(ui);
  });
});
