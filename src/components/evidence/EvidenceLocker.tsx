import { useState } from 'react';
import {
  ShieldCheck,
  Award,
  FileText,
  Download,
  Terminal,
  Clock,
  Layers,
} from 'lucide-react';
import { Button, Card } from '../ui';
import { useLanguage } from '../../i18n';
import { ALL_BADGES } from '../../content/badges';
import type { EvidenceCategory } from '../../engine/gamification/types';
import type { LearnerProfile } from '../../storage/adapter';

interface EvidenceLockerProps {
  profile?: LearnerProfile | null;
}

export function EvidenceLocker({ profile }: EvidenceLockerProps) {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<EvidenceCategory | 'all'>('all');

  const earnedBadgeIds = profile?.earnedBadges ?? [];
  const evidenceEntries = profile?.evidenceLog ?? [];

  const filteredEntries = activeCategory === 'all'
    ? evidenceEntries
    : evidenceEntries.filter((e) => e.category === activeCategory);

  const handleExportMarkdown = () => {
    let md = `# Kadai Engineering Portfolio — SDE-2 Evidence Locker\n\n`;
    md += `**Engineer:** ${profile?.displayName || 'Backend Intern'}\n`;
    md += `**Rank:** ${profile?.rank || 'Intern'} (${profile?.xp || 0} XP)\n`;
    md += `**Generated:** ${new Date().toLocaleDateString()}\n\n`;

    md += `## 1. Earned Engineering Badges\n\n`;
    ALL_BADGES.forEach((b) => {
      const isEarned = earnedBadgeIds.includes(b.id);
      md += `- [${isEarned ? 'x' : ' '}] **${b.name.en}**: ${b.description.en}\n`;
    });

    md += `\n## 2. Diagnosed Bugs, Outages & Mitigations\n\n`;
    evidenceEntries.forEach((ev, idx) => {
      md += `### ${idx + 1}. ${ev.title.en} (${ev.category.toUpperCase()})\n`;
      md += `**Phase:** ${ev.phaseId} | **Timestamp:** ${ev.timestamp}\n\n`;
      md += `**Impact:** ${ev.impactSummary.en}\n\n`;
      md += `\`\`\`python\n${ev.technicalProof}\n\`\`\`\n\n`;
    });

    const blob = new Blob([md], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hearthos-evidence-portfolio-${Date.now()}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const categories: { id: EvidenceCategory | 'all'; label: string }[] = [
    { id: 'all', label: 'All Evidence' },
    { id: 'bug-fix', label: 'Bug Fixes' },
    { id: 'performance-benchmark', label: 'Performance' },
    { id: 'outage-postmortem', label: 'Outages' },
    { id: 'architecture-rfc', label: 'RFCs' },
  ];

  return (
    <div data-tour-target="tour-evidence-locker" className="space-y-5 p-1 max-w-5xl mx-auto">
      {/* Header & Export Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-surface-panel-alt rounded-2xl border border-surface-border">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-led-cyan" />
            <h2 className="text-base font-bold text-text-primary">
              Evidence Locker — SDE-2 Interview Portfolio
            </h2>
          </div>
          <p className="text-xs text-text-secondary">
            Auto-compiled engineering proof: every diagnosed bug, outage resolved, and query optimized in Kadai.
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          onClick={handleExportMarkdown}
          className="text-xs font-code gap-1.5 self-start sm:self-auto"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export Portfolio (.md)</span>
        </Button>
      </div>

      {/* Earned Badges Showcase */}
      <div className="p-4 bg-surface-panel-alt rounded-2xl border border-surface-border space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-code font-bold text-led-emerald uppercase">
            <Award className="w-4 h-4" />
            <span>Engineering Badges ({earnedBadgeIds.length} / {ALL_BADGES.length})</span>
          </div>
          <span className="text-[10px] font-code text-text-muted">
            Proof-of-Work Unlocks
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {ALL_BADGES.map((badge) => {
            const isEarned = earnedBadgeIds.includes(badge.id);

            return (
              <div
                key={badge.id}
                className={`p-3 rounded-xl border transition-all ${
                  isEarned
                    ? 'bg-surface-desktop border-led-cyan/40 shadow-sm shadow-led-cyan/5'
                    : 'bg-surface-desktop/40 border-surface-border opacity-50'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className={`text-xs font-code font-bold ${isEarned ? 'text-led-cyan' : 'text-text-muted'}`}>
                    {t(badge.name)}
                  </span>
                  <span
                    className={`text-[9px] font-code px-1.5 py-0.5 rounded uppercase font-bold ${
                      isEarned
                        ? 'bg-led-emerald/20 text-led-emerald border border-led-emerald/30'
                        : 'bg-surface-panel text-text-muted'
                    }`}
                  >
                    {isEarned ? 'Unlocked' : 'Locked'}
                  </span>
                </div>
                <p className="text-[11px] text-text-secondary leading-relaxed">
                  {t(badge.description)}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Evidence Log & Filter Bar */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1 bg-surface-desktop p-1 rounded-xl border border-surface-border">
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setActiveCategory(c.id)}
                className={`px-3 py-1 rounded-lg text-xs font-code transition-colors ${
                  activeCategory === c.id
                    ? 'bg-led-cyan text-text-inverse font-bold'
                    : 'text-text-muted hover:text-text-primary'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <span className="text-xs font-code text-text-muted">
            {filteredEntries.length} Verified Entries
          </span>
        </div>

        {/* Entries List */}
        <div className="space-y-3">
          {filteredEntries.length === 0 ? (
            <Card className="bg-surface-panel-alt border-surface-border p-8 text-center space-y-2">
              <ShieldCheck className="w-8 h-8 text-led-cyan mx-auto opacity-70" />
              <h3 className="text-sm font-semibold text-text-primary">
                Your Evidence Locker is Ready for Proof-of-Work
              </h3>
              <p className="text-xs text-text-secondary max-w-md mx-auto leading-relaxed">
                Complete your first mission, resolve a Debugging Dungeon, review a PR in Code Review Dojo, or defeat a Phase Boss to automatically record verified code diffs and impact summaries here.
              </p>
            </Card>
          ) : (
          filteredEntries.map((ev) => (
            <Card
              key={ev.id}
              className="bg-surface-panel-alt border-surface-border hover:border-surface-borderHover space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-surface-border/60">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-led-cyan shrink-0" />
                  <h3 className="text-sm font-semibold text-text-primary">
                    {t(ev.title)}
                  </h3>
                </div>

                <div className="flex items-center gap-2 text-[10px] font-code text-text-muted">
                  <span className="px-1.5 py-0.5 rounded bg-surface-desktop border border-surface-border uppercase font-semibold text-led-cyan">
                    {ev.phaseId}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{new Date(ev.timestamp).toLocaleDateString()}</span>
                  </span>
                </div>
              </div>

              <p className="text-xs text-text-secondary leading-relaxed">
                {t(ev.impactSummary)}
              </p>

              {/* Technical Proof Codebox */}
              <div className="p-2.5 rounded-xl bg-surface-desktop border border-surface-border space-y-1 font-code text-xs">
                <div className="flex items-center gap-1.5 text-[10px] text-text-muted uppercase">
                  <Terminal className="w-3 h-3 text-led-emerald" />
                  <span>Technical Proof / Hotfix</span>
                </div>
                <pre className="text-text-primary overflow-x-auto whitespace-pre-wrap">
                  {ev.technicalProof}
                </pre>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {ev.skillsTags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-code px-2 py-0.5 rounded-full bg-surface-desktop border border-surface-border text-text-muted flex items-center gap-1"
                  >
                    <Layers className="w-2.5 h-2.5 text-led-cyan" />
                    <span>{tag}</span>
                  </span>
                ))}
              </div>
            </Card>
          ))
          )}
        </div>
      </div>
    </div>
  );
}
