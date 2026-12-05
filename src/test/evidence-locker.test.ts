import { describe, it, expect } from 'vitest';
import { ALL_BADGES } from '../content/badges';
import type { EvidenceEntry } from '../engine/gamification/types';

describe('Evidence Locker & Career Portfolio Verification', () => {
  it('defines valid SDE-2 career badges with bilingual name and description', () => {
    expect(ALL_BADGES.length).toBeGreaterThan(0);

    for (const badge of ALL_BADGES) {
      expect(badge.id).toBeTruthy();
      expect(badge.name.en).toBeTruthy();
      expect(badge.name.ta).toBeTruthy();
      expect(badge.description.en).toBeTruthy();
      expect(badge.description.ta).toBeTruthy();
      expect(badge.category).toBeTruthy();
      expect(['architecture', 'debugging', 'performance', 'security', 'testing']).toContain(badge.category);
    }
  });

  it('validates evidence entry schema with technical proof and impact summary', () => {
    const entry: EvidenceEntry = {
      id: 'ev-test-incident',
      title: {
        en: 'Resolved Diwali Flash Sale Connection Saturation',
        ta: 'Diwali Flash Sale Connection Pool Issue Solved',
      },
      category: 'outage-postmortem',
      timestamp: new Date().toISOString(),
      phaseId: 'P11',
      impactSummary: {
        en: 'Configured connection pooling and circuit breaking to survive 100x traffic spike.',
        ta: 'Connection pooling matrum circuit breaker set panni 100x traffic survive aachu.',
      },
      technicalProof: 'pool_size=20, max_overflow=10',
      skillsTags: ['Distributed Systems', 'Connection Pooling', 'Resilience'],
    };

    expect(entry.id).toBe('ev-test-incident');
    expect(entry.skillsTags).toHaveLength(3);
    expect(entry.impactSummary.en).toContain('100x traffic');
    expect(entry.technicalProof).toContain('pool_size');
  });

  it('supports filtering evidence by category', () => {
    const entries: EvidenceEntry[] = [
      {
        id: 'e1',
        title: { en: 'Bug 1', ta: 'Bug 1' },
        category: 'bug-fix',
        timestamp: '2026-11-23T10:00:00Z',
        phaseId: 'P1',
        impactSummary: { en: 'Fixed bug', ta: 'Bug fixed' },
        technicalProof: 'code',
        skillsTags: ['Python'],
      },
      {
        id: 'e2',
        title: { en: 'RFC 1', ta: 'RFC 1' },
        category: 'architecture-rfc',
        timestamp: '2026-11-23T11:00:00Z',
        phaseId: 'P10',
        impactSummary: { en: 'Architected RFC', ta: 'RFC written' },
        technicalProof: 'rfc',
        skillsTags: ['Architecture'],
      },
    ];

    const bugFixes = entries.filter((e) => e.category === 'bug-fix');
    const rfcs = entries.filter((e) => e.category === 'architecture-rfc');

    expect(bugFixes).toHaveLength(1);
    expect(rfcs).toHaveLength(1);
  });
});
