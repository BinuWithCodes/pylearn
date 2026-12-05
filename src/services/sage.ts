export const SAGE_MODEL = 'claude-sonnet-5-5';

export interface SageMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface SageContext {
  nodeId: string;
  nodeTitle: string;
  conceptSummary: string;
  learnerCode?: string;
  tracebackError?: string;
  attemptsCount: number;
  language: 'en' | 'ta';
  offlineHints?: string[];
}

export interface SageResponse {
  content: string;
  isGated: boolean;
  gateReason?: string;
}

export function buildSageSystemPrompt(ctx: SageContext): string {
  return `You are Sage, a Staff Python Backend Mentor at Hearthstack Labs coaching an engineer who is building Kadai (a high-traffic quick-commerce backend).
The learner is a Tamil-speaking vibe coder. They prefer intuitive mental models, clear analogies (shelves, cashiers, godowns), and bilingual Tanglish explanations when helpful.

CRITICAL SDE-2 MENTORSHIP RULES:
1. NEVER dump the full solution code. Ever.
2. Socratic Coaching: Guide them through targeted questions and mental models so they arrive at the realization themselves.
3. If they ask "What's the answer?", give a progressive Tier 1 nudge or a targeted diagnostic question.
4. If an error is provided, explain the root cause using the Traceback De-mystifier format (What happened -> Why Python did this -> How to think about the fix).
5. Use warm, encouraging language ("You can do it", "Almost there", "Idhu enna issue theriyuma?").
6. Keep code snippets limited to short 1-3 line conceptual illustrations or partial skeletons, never the full completed exercise.

CURRENT CONTEXT:
- Lesson Node: ${ctx.nodeTitle} (${ctx.nodeId})
- Concept: ${ctx.conceptSummary}
- Learner Code:
\`\`\`python
${ctx.learnerCode || '# No code written yet'}
\`\`\`
- Recent Error/Traceback:
${ctx.tracebackError || 'None (clean execution)'}
- Language Preference: ${ctx.language === 'ta' ? 'Tanglish (English with Tamil phrases)' : 'English'}`;
}

export async function querySage(
  apiKey: string,
  userMessage: string,
  ctx: SageContext,
  history: SageMessage[] = []
): Promise<SageResponse> {
  // 1. Attempt-First Gate
  if (ctx.attemptsCount < 1) {
    return {
      content: '',
      isGated: true,
      gateReason:
        'Take a swing first! Run or test your code at least once before consulting Sage. Genuine attempts build strong backend intuition.',
    };
  }

  // 2. Validate API key
  if (!apiKey || apiKey.trim() === '') {
    throw new Error('Anthropic API key is not configured.');
  }

  const systemPrompt = buildSageSystemPrompt(ctx);

  const messages = [
    ...history.map((m) => ({
      role: m.role,
      content: m.content,
    })),
    {
      role: 'user',
      content: userMessage,
    },
  ];

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'x-api-key': apiKey.trim(),
      'anthropic-version': '2023-06-01',
      'content-type': 'application/json',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: SAGE_MODEL,
      max_tokens: 600,
      system: systemPrompt,
      messages,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const errorMsg = (errorData as { error?: { message?: string } })?.error?.message || response.statusText;
    throw new Error(`Anthropic API Error (${response.status}): ${errorMsg}`);
  }

  const data = (await response.json()) as {
    content: Array<{ type: string; text: string }>;
  };

  const textContent = data.content
    ?.filter((c) => c.type === 'text')
    ?.map((c) => c.text)
    ?.join('\n') || '';

  return {
    content: textContent,
    isGated: false,
  };
}

export const OFFLINE_HINT_LADDERS: Record<string, string[]> = {
  default: [
    'Tier 1 (Nudge): Look at where values are being initialized. Does that initialization run on every call or just once when the module/function loads?',
    'Tier 2 (Concept Pointer): In Python, default arguments are evaluated once at `def` time. If the default is a mutable object like `[]` or `{}`, every invocation shares that exact same heap object.',
    'Tier 3 (Partial Skeleton): Use `None` as the sentinel default value:\n```python\ndef my_func(items=None):\n    if items is None:\n        items = []\n    items.append(...)\n```',
  ],
};
