import { useState } from 'react';
import { GitPullRequest, CheckCircle2, AlertCircle, Send, ShieldCheck } from 'lucide-react';
import { Button } from '../ui';
import { useLanguage } from '../../i18n';
import { CODE_REVIEW_PRS, type CodeReviewPrDef } from '../../content/crises/code-reviews';
import { evaluateCodeReview } from '../../engine/workmodes-evaluators';

interface CodeReviewDojoProps {
  onReviewSubmitted?: (prId: string) => void;
}

export function CodeReviewDojo({ onReviewSubmitted }: CodeReviewDojoProps) {
  const { t } = useLanguage();
  const [selectedPrId, setSelectedPrId] = useState<string>(CODE_REVIEW_PRS[0].id);
  const [selectedAntipatterns, setSelectedAntipatterns] = useState<string[]>([]);
  const [commentText, setCommentText] = useState('');
  const [feedbackResult, setFeedbackResult] = useState<string | null>(null);
  const [isApproved, setIsApproved] = useState(false);

  const activePr: CodeReviewPrDef =
    CODE_REVIEW_PRS.find((p) => p.id === selectedPrId) || CODE_REVIEW_PRS[0];

  const diffLines = activePr.diffCode.split('\n');

  const antipatternOptions = [
    { id: 'mutable-default', label: 'Mutable Default Argument' },
    { id: 'sql-injection', label: 'Raw SQL Injection Risk' },
    { id: 'n-plus-one', label: 'N+1 Database Query Explosion' },
    { id: 'blocking-io', label: 'Sync Blocking I/O in Async Route' },
    { id: 'hardcoded-secret', label: 'Hardcoded Secret in Git' },
    { id: 'missing-idempotency', label: 'Missing Idempotency Key' },
  ];

  const toggleTag = (id: string) => {
    setSelectedAntipatterns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmitReview = () => {
    const evalRes = evaluateCodeReview(activePr, selectedAntipatterns, commentText);
    setIsApproved(evalRes.approved);
    setFeedbackResult(evalRes.message);
    if (evalRes.approved && onReviewSubmitted) {
      onReviewSubmitted(activePr.id);
    }
  };

  return (
    <div className="p-4 bg-surface-panel-alt rounded-2xl border border-surface-border space-y-4 max-w-4xl mx-auto">
      {/* Header & PR Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-surface-border">
        <div className="flex items-center gap-2">
          <GitPullRequest className="w-5 h-5 text-led-cyan" />
          <div>
            <h2 className="text-sm font-bold text-text-primary">
              Code Review Dojo — Senior Staff Engineering
            </h2>
            <p className="text-xs text-text-secondary">
              Catch production defects, propose concrete fixes, and model kind, blameless review tone
            </p>
          </div>
        </div>

        {/* PR Switcher Pills */}
        <div className="flex flex-wrap items-center gap-1 p-1 bg-surface-desktop rounded-lg border border-surface-border">
          {CODE_REVIEW_PRS.map((pr) => (
            <button
              key={pr.id}
              type="button"
              onClick={() => {
                setSelectedPrId(pr.id);
                setSelectedAntipatterns([]);
                setCommentText('');
                setFeedbackResult(null);
                setIsApproved(false);
              }}
              className={`px-2.5 py-1 rounded text-xs font-code transition-colors ${
                selectedPrId === pr.id
                  ? 'bg-led-cyan text-text-inverse font-bold'
                  : 'text-text-muted hover:text-text-primary'
              }`}
            >
              PR #{pr.prNumber}
            </button>
          ))}
        </div>
      </div>

      {/* Active PR Context */}
      <div className="p-3.5 rounded-xl bg-surface-desktop border border-surface-border space-y-1">
        <div className="flex items-center justify-between text-xs font-code">
          <span className="font-bold text-text-primary">{t(activePr.title)}</span>
          <span className="text-text-muted">Author: {activePr.author}</span>
        </div>
        <p className="text-xs text-text-secondary leading-relaxed">
          {t(activePr.description)}
        </p>
      </div>

      {/* Unified Git Diff Viewer */}
      <div className="p-3 rounded-xl bg-surface-desktop border border-surface-border space-y-1 font-code text-xs overflow-x-auto select-none">
        <div className="text-[10px] text-text-muted uppercase mb-1">
          Git Diff (Unified)
        </div>
        {diffLines.map((line, idx) => {
          const isAdd = line.startsWith('+');
          const isDel = line.startsWith('-');
          const isHunk = line.startsWith('@@');

          return (
            <div
              key={idx}
              className={`px-2 py-0.5 rounded leading-relaxed ${
                isAdd
                  ? 'bg-led-emerald/10 text-led-emerald font-semibold'
                  : isDel
                  ? 'bg-led-amber/10 text-led-amber'
                  : isHunk
                  ? 'text-led-cyan/80'
                  : 'text-text-secondary'
              }`}
            >
              <pre>{line || ' '}</pre>
            </div>
          );
        })}
      </div>

      {/* Antipattern Tagger & Feedback Box */}
      <div className="p-3.5 bg-surface-desktop rounded-xl border border-surface-border space-y-3">
        <div className="space-y-1.5">
          <span className="text-[10px] uppercase font-code text-text-muted font-bold">
            1. Tag Suspected Antipattern(s) / Flaw(s)
          </span>
          <div className="flex flex-wrap gap-1.5">
            {antipatternOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => toggleTag(opt.id)}
                className={`px-2.5 py-1.5 rounded-lg border text-xs font-code transition-all ${
                  selectedAntipatterns.includes(opt.id)
                    ? 'bg-led-amber/15 border-led-amber text-led-amber font-bold shadow-sm'
                    : 'bg-surface-panel border-surface-border text-text-secondary hover:text-text-primary'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Written Review Comment */}
        <div className="space-y-1.5">
          <span className="text-[10px] uppercase font-code text-text-muted font-bold">
            2. Leave Constructive SDE-2 Review Comment (Reason + Concrete Fix)
          </span>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="e.g. Suggest replacing items=[] with items=None so carts aren't shared across requests..."
              className="flex-1 px-3 py-1.5 rounded-lg bg-surface-panel border border-surface-border font-code text-xs text-text-primary focus:outline-none focus:border-led-cyan"
            />
            <Button
              variant="primary"
              size="sm"
              onClick={handleSubmitReview}
              disabled={selectedAntipatterns.length === 0}
              className="text-xs font-code gap-1"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Submit Review</span>
            </Button>
          </div>
        </div>

        {/* Review Outcome Feedback */}
        {feedbackResult && (
          <div
            className={`p-3 rounded-lg border text-xs font-code space-y-2 ${
              isApproved
                ? 'bg-led-emerald/10 border-led-emerald/40 text-led-emerald'
                : 'bg-led-amber/10 border-led-amber/40 text-text-primary'
            }`}
          >
            <div className="flex items-start gap-2">
              {isApproved ? (
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-4 h-4 text-led-amber shrink-0 mt-0.5" />
              )}
              <div className="space-y-1">
                <div>{feedbackResult}</div>
                {isApproved && (
                  <div className="text-[11px] text-text-secondary opacity-90">
                    {t(activePr.rubricAdvice)}
                  </div>
                )}
              </div>
            </div>

            {isApproved && (
              <div className="p-2.5 rounded-lg bg-surface-desktop border border-led-emerald/30 space-y-1">
                <div className="flex items-center gap-1.5 text-[10px] uppercase text-led-emerald font-bold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Staff Engineer Reference Fix</span>
                </div>
                <pre className="text-[11px] text-text-primary overflow-x-auto whitespace-pre-wrap">
                  {activePr.fixedDiffCode}
                </pre>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
