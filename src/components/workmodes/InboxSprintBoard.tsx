import { useState } from 'react';
import {
  Inbox,
  ArrowRight,
  Swords,
  Bug,
  AlertOctagon,
  GitPullRequest,
  History,
  Scale,
  HelpCircle,
  CheckCircle2,
} from 'lucide-react';
import { useLanguage } from '../../i18n';
import { SPRINT_TICKETS } from '../../content/crises/inbox-tickets';
import type { CrisisModeType } from './CrisisEncounterModal';
import type { LearnerProfile } from '../../storage/adapter';

interface InboxSprintBoardProps {
  profile?: LearnerProfile;
  onUpdateTicketStatus?: (ticketId: string, nextStatus: 'todo' | 'in-progress' | 'done') => void;
  onOpenMission?: (nodeId: string) => void;
  onOpenCrisis?: (mode: CrisisModeType) => void;
}

export function InboxSprintBoard({
  profile,
  onUpdateTicketStatus,
  onOpenMission,
  onOpenCrisis,
}: InboxSprintBoardProps) {
  const { t } = useLanguage();
  const [askedQuestions, setAskedQuestions] = useState<Record<string, boolean>>({});
  const ticketOverrides = profile?.ticketStates ?? {};

  const tickets = SPRINT_TICKETS.map((tk) => ({
    ...tk,
    status: ticketOverrides[tk.id] ?? tk.status,
  }));

  const moveTicket = (ticketId: string, nextStatus: 'todo' | 'in-progress' | 'done') => {
    if (onUpdateTicketStatus) {
      onUpdateTicketStatus(ticketId, nextStatus);
    }
  };

  const columns: { id: 'todo' | 'in-progress' | 'done'; title: string }[] = [
    { id: 'todo', title: 'To Do' },
    { id: 'in-progress', title: 'In Progress' },
    { id: 'done', title: 'Shipped (Done)' },
  ];

  return (
    <div
      data-tour-target="tour-inbox-board"
      className="p-4 bg-surface-panel-alt rounded-2xl border border-surface-border space-y-4"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-surface-border">
        <div className="flex items-center gap-2">
          <Inbox className="w-5 h-5 text-led-cyan" />
          <div>
            <h2 className="text-sm font-bold text-text-primary">
              Inbox &amp; Sprint Board — Hearthstack Labs
            </h2>
            <p className="text-xs text-text-secondary">
              Clarify ambiguous PM tickets, triage incidents, refactor legacy code, and defend RFCs
            </p>
          </div>
        </div>

        {onOpenCrisis && (
          <div data-tour-target="tour-crisis-modes" className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => onOpenCrisis('boss')}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-led-violet/15 border border-led-violet/40 text-led-violet text-[11px] font-code font-semibold hover:bg-led-violet/25 transition-colors"
            >
              <Swords className="w-3.5 h-3.5" />
              <span>Bosses</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenCrisis('dungeon')}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-led-amber/15 border border-led-amber/40 text-led-amber text-[11px] font-code font-semibold hover:bg-led-amber/25 transition-colors"
            >
              <Bug className="w-3.5 h-3.5" />
              <span>Dungeons</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenCrisis('siren')}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-led-amber/15 border border-led-amber/40 text-led-amber text-[11px] font-code font-semibold hover:bg-led-amber/25 transition-colors"
            >
              <AlertOctagon className="w-3.5 h-3.5" />
              <span>Sirens</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenCrisis('review')}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-led-cyan/15 border border-led-cyan/40 text-led-cyan text-[11px] font-code font-semibold hover:bg-led-cyan/25 transition-colors"
            >
              <GitPullRequest className="w-3.5 h-3.5" />
              <span>PR Dojo</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenCrisis('archaeology')}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-led-emerald/15 border border-led-emerald/40 text-led-emerald text-[11px] font-code font-semibold hover:bg-led-emerald/25 transition-colors"
            >
              <History className="w-3.5 h-3.5" />
              <span>Archaeology</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenCrisis('tradeoff')}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-led-cyan/15 border border-led-cyan/40 text-led-cyan text-[11px] font-code font-semibold hover:bg-led-cyan/25 transition-colors"
            >
              <Scale className="w-3.5 h-3.5" />
              <span>RFC Arena</span>
            </button>
          </div>
        )}
      </div>

      {/* Kanban 3-Column Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {columns.map((col) => {
          const colTickets = tickets.filter((t) => t.status === col.id);

          return (
            <div
              key={col.id}
              className="p-3 bg-surface-desktop rounded-xl border border-surface-border space-y-2.5 flex flex-col"
            >
              <div className="flex items-center justify-between text-xs font-code font-bold text-text-primary pb-1 border-b border-surface-border">
                <span>{col.title}</span>
                <span className="text-[10px] px-1.5 py-0.2 rounded bg-surface-panel border border-surface-border text-text-muted">
                  {colTickets.length}
                </span>
              </div>

              <div className="space-y-2 flex-1">
                {colTickets.length === 0 ? (
                  <div className="py-6 text-center text-xs font-code text-text-muted italic">
                    (No tickets)
                  </div>
                ) : (
                  colTickets.map((ticket) => (
                    <div
                      key={ticket.id}
                      className="p-3 rounded-lg bg-surface-panel border border-surface-border hover:border-surface-border-hover space-y-2 transition-all"
                    >
                      <div className="flex items-center justify-between text-[10px] font-code">
                        <span className="font-semibold text-led-cyan">{ticket.sender}</span>
                        <span
                          className={`px-1.5 py-0.2 rounded uppercase font-bold ${
                            ticket.priority === 'critical'
                              ? 'bg-led-violet/20 text-led-violet'
                              : ticket.priority === 'high'
                              ? 'bg-led-amber/20 text-led-amber'
                              : 'bg-surface-desktop text-text-muted'
                          }`}
                        >
                          {ticket.priority}
                        </span>
                      </div>

                      <h4 className="text-xs font-semibold text-text-primary">
                        {t(ticket.title)}
                      </h4>

                      <p className="text-[11px] text-text-secondary leading-relaxed">
                        {t(ticket.body)}
                      </p>

                      {/* Interactive Sprint Clarifier Questions */}
                      {ticket.clarifyingQuestions && ticket.clarifyingQuestions.length > 0 && (
                        <div className="space-y-1.5 pt-1 border-t border-surface-border/40">
                          <div className="text-[10px] font-code text-led-amber uppercase font-bold flex items-center gap-1">
                            <HelpCircle className="w-3 h-3" />
                            <span>Sprint Clarifier (Ask Before Coding)</span>
                          </div>
                          {ticket.clarifyingQuestions.map((cq) => {
                            const asked = Boolean(askedQuestions[cq.id]);
                            return (
                              <div key={cq.id} className="space-y-1">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setAskedQuestions((prev) => ({ ...prev, [cq.id]: true }))
                                  }
                                  className={`w-full text-left px-2 py-1 rounded border text-[10px] font-code transition-colors ${
                                    asked
                                      ? 'bg-led-emerald/10 border-led-emerald/40 text-led-emerald'
                                      : 'bg-surface-desktop border-surface-border text-text-secondary hover:text-text-primary'
                                  }`}
                                >
                                  {asked ? '✓ ' : '? '}
                                  {t(cq.question)}
                                </button>
                                {asked && (
                                  <div className="p-2 rounded bg-surface-desktop border border-led-emerald/30 text-[10px] space-y-1">
                                    <div className="text-text-primary">{t(cq.pmAnswer)}</div>
                                    <div className="text-led-emerald font-code flex items-center gap-1">
                                      <CheckCircle2 className="w-3 h-3 shrink-0" />
                                      <span>Spec: {cq.acceptanceCriterion}</span>
                                    </div>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}

                      <div className="flex items-center justify-between pt-1 border-t border-surface-border/50">
                        <span className="text-[10px] font-code text-text-muted">
                          {ticket.phaseTag}
                        </span>

                        <div className="flex items-center gap-2">
                          {ticket.status !== 'done' && (
                            <button
                              type="button"
                              onClick={() => moveTicket(ticket.id, 'done')}
                              className="text-[10px] font-code text-led-emerald hover:underline"
                            >
                              Mark Done
                            </button>
                          )}
                          {ticket.id === 'ticket-3' && onOpenCrisis && (
                            <button
                              type="button"
                              onClick={() => onOpenCrisis('review')}
                              className="text-[10px] font-code text-led-cyan flex items-center gap-0.5 hover:underline"
                            >
                              <span>Review PR</span>
                              <ArrowRight className="w-2.5 h-2.5" />
                            </button>
                          )}
                          {ticket.associatedNodeId && onOpenMission && (
                            <button
                              type="button"
                              onClick={() => onOpenMission(ticket.associatedNodeId!)}
                              className="text-[10px] font-code text-led-cyan flex items-center gap-0.5 hover:underline"
                            >
                              <span>Open</span>
                              <ArrowRight className="w-2.5 h-2.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
