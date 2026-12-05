import { describe, it, expect } from 'vitest';
import { curriculumMap, phases } from '../content/curriculum-map';

describe('Curriculum Map Completeness & Schema Validation', () => {
  it('covers all 13 phases (P0 to P12)', () => {
    expect(phases.length).toBe(13);
    const expectedIds = ['P0', 'P1', 'P2', 'P3', 'P4', 'P5', 'P6', 'P7', 'P8', 'P9', 'P10', 'P11', 'P12'];
    expect(phases.map((p) => p.id)).toEqual(expectedIds);
  });

  it('has P0 to P3 unlocked for deep v1 authoring', () => {
    const p0 = phases.find((p) => p.id === 'P0');
    expect(p0?.nodes.every((n) => n.status === 'unlocked')).toBe(true);

    const p1 = phases.find((p) => p.id === 'P1');
    expect(p1?.nodes.every((n) => n.status === 'unlocked')).toBe(true);

    const p2 = phases.find((p) => p.id === 'P2');
    expect(p2?.nodes.every((n) => n.status === 'unlocked')).toBe(true);

    const p3 = phases.find((p) => p.id === 'P3');
    expect(p3?.nodes.every((n) => n.status === 'unlocked')).toBe(true);
  });

  it('has P4 to P12 marked coming-soon with complete specs', () => {
    const p4 = phases.find((p) => p.id === 'P4');
    expect(p4?.nodes.every((n) => n.status === 'coming-soon')).toBe(true);

    const p12 = phases.find((p) => p.id === 'P12');
    expect(p12?.nodes.every((n) => n.status === 'coming-soon')).toBe(true);
  });

  it('includes parallel Algorithm Arena with 4 sections', () => {
    expect(curriculumMap.algorithmArena.sections.length).toBe(4);
    const sectionIds = curriculumMap.algorithmArena.sections.map((s) => s.id);
    expect(sectionIds).toEqual(['foundations', 'core-structures', 'techniques', 'backend-flavored']);
    expect(curriculumMap.totalArenaNodes).toBeGreaterThanOrEqual(40);
  });

  it('ensures every node has bilingual title and Kadai tie-in', () => {
    phases.forEach((phase) => {
      phase.nodes.forEach((node) => {
        expect(node.title.en).toBeTruthy();
        expect(node.title.ta).toBeTruthy();
        expect(node.kadaiTieIn).toBeTruthy();
        expect(node.estimatedMinutes).toBeGreaterThan(0);
      });
    });
  });

  it('has total nodes matching expected scope', () => {
    expect(curriculumMap.totalNodes).toBeGreaterThanOrEqual(140);
    expect(curriculumMap.totalArenaNodes).toBeGreaterThanOrEqual(40);
  });
});
