import { describe, it, expect } from 'vitest';
import { curriculumMap } from '../content/curriculum-map';
import { ui } from '../i18n/strings/ui';

describe('Curriculum UI & Modal Data Integration', () => {
  it('defines bilingual strings for curriculum navigation and labels', () => {
    expect(ui.curriculum.title.en).toBe('Backend Quest Curriculum');
    expect(ui.curriculum.title.ta).toBeTruthy();
    expect(ui.curriculum.buttonLabel.en).toBe('Curriculum');
    expect(ui.curriculum.campaignTab.en).toContain('P0–P12');
    expect(ui.curriculum.arenaTab.en).toContain('Algorithm Arena');
    expect(ui.curriculum.searchPlaceholder.en).toBeTruthy();
  });

  it('exposes all 13 phases in curriculumMap for the modal accordion', () => {
    expect(curriculumMap.phases.length).toBe(13);
    const phaseIds = curriculumMap.phases.map((p) => p.id);
    expect(phaseIds).toEqual(['P0', 'P1', 'P2', 'P3', 'P4', 'P5', 'P6', 'P7', 'P8', 'P9', 'P10', 'P11', 'P12']);
  });

  it('ensures each phase provides boss battle information and kadai version', () => {
    curriculumMap.phases.forEach((phase) => {
      expect(phase.bossName).toBeTruthy();
      expect(phase.bossDescription.en).toBeTruthy();
      expect(phase.bossDescription.ta).toBeTruthy();
      expect(phase.kadaiVersion).toBeTruthy();
      expect(phase.nodes.length).toBeGreaterThan(0);
    });
  });

  it('ensures Algorithm Arena has all 4 categorized sections with nodes', () => {
    expect(curriculumMap.algorithmArena.sections.length).toBe(4);
    curriculumMap.algorithmArena.sections.forEach((section) => {
      expect(section.id).toBeTruthy();
      expect(section.title.en).toBeTruthy();
      expect(section.nodes.length).toBeGreaterThan(0);
    });
  });
});
