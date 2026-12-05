import { useState } from 'react';
import { Sparkles, Send, ShieldAlert, Key, MessageSquare, HelpCircle } from 'lucide-react';
import { Button } from '../ui';
import { querySage, OFFLINE_HINT_LADDERS, type SageMessage, type SageContext } from '../../services/sage';

interface SageChatWindowProps {
  apiKey?: string | null;
  context: SageContext;
  onOpenSettings?: () => void;
}

export function SageChatWindow({
  apiKey,
  context,
  onOpenSettings,
}: SageChatWindowProps) {
  const [messages, setMessages] = useState<SageMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [revealedTier, setRevealedTier] = useState<number>(0);

  const hasApiKey = !!apiKey && apiKey.trim().length > 0;
  const isAttemptGated = context.attemptsCount < 1;
  const activeHintLadder =
    context.offlineHints && context.offlineHints.length > 0
      ? context.offlineHints
      : OFFLINE_HINT_LADDERS.default;

  const handleSend = async (customPrompt?: string) => {
    const promptToSend = customPrompt || input;
    if (!promptToSend.trim() || isLoading) return;

    setErrorMsg(null);
    const userMsg: SageMessage = { role: 'user', content: promptToSend };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await querySage(apiKey || '', promptToSend, context, messages);
      if (response.isGated) {
        setErrorMsg(response.gateReason || 'Attempt gate triggered.');
      } else {
        setMessages((prev) => [...prev, { role: 'assistant', content: response.content }]);
      }
    } catch (err) {
      setErrorMsg((err as Error).message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRevealNextHint = () => {
    if (revealedTier < 3) {
      setRevealedTier((prev) => prev + 1);
    }
  };

  return (
    <div className="flex flex-col h-full bg-surface-panel-alt rounded-2xl border border-surface-border overflow-hidden">
      {/* Header */}
      <div className="p-3.5 border-b border-surface-border bg-surface-panel flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-led-cyan/20 border border-led-cyan/40 flex items-center justify-center text-led-cyan">
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-bold text-text-primary">Sage</span>
              <span className="text-[10px] font-code px-1.5 py-0.2 rounded bg-led-cyan/10 text-led-cyan border border-led-cyan/20">
                Staff Mentor
              </span>
            </div>
            <span className="text-[10px] text-text-muted">
              {hasApiKey ? 'Claude Sonnet 5.5 (Direct BYOK)' : 'Offline Socratic Ladder'}
            </span>
          </div>
        </div>

        {onOpenSettings && (
          <button
            onClick={onOpenSettings}
            className="text-[11px] font-code text-text-muted hover:text-led-cyan transition-colors flex items-center gap-1"
          >
            <Key className="w-3 h-3" />
            <span>{hasApiKey ? 'Key Set' : 'Add Key'}</span>
          </button>
        )}
      </div>

      {/* Main Body */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3.5 text-xs font-code">
        {/* Attempt-First Gate Warning */}
        {isAttemptGated && (
          <div className="p-3 bg-led-amber/10 border border-led-amber/30 rounded-xl space-y-2">
            <div className="flex items-center gap-1.5 text-led-amber font-bold">
              <ShieldAlert className="w-4 h-4" />
              <span>Attempt-First Gate Active</span>
            </div>
            <p className="text-text-secondary leading-relaxed font-sans text-xs">
              Take a swing first! Run your code or tests at least once before consulting Sage. Trying before asking builds permanent backend muscle memory.
            </p>
          </div>
        )}

        {/* Offline Mode / Hint Ladder */}
        {!hasApiKey ? (
          <div className="space-y-3">
            <div className="p-3 bg-surface-desktop rounded-xl border border-surface-border space-y-1.5">
              <span className="text-text-primary font-bold">Offline Mentor Mode</span>
              <p className="text-text-muted leading-relaxed font-sans">
                No API key configured. You can use our pre-authored 3-tier Socratic hint ladder or connect your Anthropic key in Settings anytime.
              </p>
            </div>

            {/* Hint Tiers */}
            <div className="space-y-2">
              {activeHintLadder.slice(0, revealedTier).map((hint, idx) => (
                <div
                  key={idx}
                  className="p-3 bg-surface-panel rounded-xl border border-surface-border text-text-primary leading-relaxed whitespace-pre-wrap"
                >
                  <span className="text-[10px] font-code text-led-amber uppercase font-bold block mb-1">
                    Tier {idx + 1} Hint
                  </span>
                  {hint}
                </div>
              ))}
            </div>

            {revealedTier < activeHintLadder.length && (
              <Button
                variant="secondary"
                size="sm"
                onClick={handleRevealNextHint}
                className="w-full text-xs font-code gap-1 text-led-cyan border-led-cyan/30 hover:bg-led-cyan/10"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>Reveal Tier {revealedTier + 1} Socratic Hint</span>
              </Button>
            )}
          </div>
        ) : (
          /* Live Sage Messages */
          <div className="space-y-3">
            {messages.length === 0 && (
              <div className="p-3 bg-surface-desktop rounded-xl border border-surface-border text-text-muted text-center space-y-1">
                <MessageSquare className="w-5 h-5 mx-auto text-led-cyan/60" />
                <p className="font-sans">
                  Ready to assist with Socratic guidance on <strong>{context.nodeTitle}</strong>.
                </p>
              </div>
            )}

            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-xl border leading-relaxed whitespace-pre-wrap ${
                  msg.role === 'user'
                    ? 'bg-led-cyan/10 border-led-cyan/30 text-text-primary ml-4'
                    : 'bg-surface-panel border-surface-border text-text-secondary mr-4'
                }`}
              >
                <div className="text-[10px] uppercase font-bold tracking-wider mb-1 text-text-muted">
                  {msg.role === 'user' ? 'You' : 'Sage'}
                </div>
                {msg.content}
              </div>
            ))}

            {isLoading && (
              <div className="p-3 bg-surface-panel rounded-xl border border-surface-border text-led-cyan animate-pulse">
                Sage is reflecting on your question...
              </div>
            )}

            {errorMsg && (
              <div className="p-2.5 bg-led-amber/10 border border-led-amber/30 rounded-xl text-led-amber text-xs font-sans">
                {errorMsg}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Quick Action Pills & Input Bar */}
      {hasApiKey && !isAttemptGated && (
        <div className="p-3 border-t border-surface-border bg-surface-panel space-y-2">
          {/* Quick Action Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-[11px] font-code">
            <button
              type="button"
              onClick={() => handleSend('What am I missing in my current mental model?')}
              className="px-2 py-0.8 rounded-lg bg-surface-desktop border border-surface-border text-text-muted hover:text-text-primary hover:border-led-cyan shrink-0 transition-colors"
            >
              What am I missing?
            </button>
            <button
              type="button"
              onClick={() => handleSend('Explain differently using a simple Kadai shop analogy')}
              className="px-2 py-0.8 rounded-lg bg-surface-desktop border border-surface-border text-text-muted hover:text-text-primary hover:border-led-amber shrink-0 transition-colors"
            >
              Shop Analogy
            </button>
            <button
              type="button"
              onClick={() => handleSend('Idhai Tanglish-la explain pannunga please')}
              className="px-2 py-0.8 rounded-lg bg-surface-desktop border border-surface-border text-text-muted hover:text-text-primary hover:border-led-cyan shrink-0 transition-colors"
            >
              Tanglish-la Sollu
            </button>
          </div>

          {/* Text Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Sage for a Socratic hint..."
              className="flex-1 px-3 py-1.5 bg-surface-desktop border border-surface-border rounded-xl text-xs font-code text-text-primary placeholder:text-text-muted focus:outline-none focus:border-led-cyan"
            />
            <Button
              type="submit"
              variant="primary"
              size="sm"
              disabled={isLoading || !input.trim()}
              className="px-2.5 py-1.5"
            >
              <Send className="w-3.5 h-3.5" />
            </Button>
          </form>
        </div>
      )}
    </div>
  );
}
