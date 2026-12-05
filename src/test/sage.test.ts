import { describe, it, expect } from 'vitest';
import {
  SAGE_MODEL,
  buildSageSystemPrompt,
  querySage,
  OFFLINE_HINT_LADDERS,
  type SageContext,
} from '../services/sage';

describe('Sage Staff Backend Mentor Service', () => {
  it('pins the required model constant', () => {
    expect(SAGE_MODEL).toBe('claude-sonnet-5-5');
  });

  it('builds a strict Socratic system prompt with zero-solution-dump rules', () => {
    const ctx: SageContext = {
      nodeId: 'p1-mutable-default',
      nodeTitle: 'Mutable Default Arguments',
      conceptSummary: 'Default arguments evaluated once at definition time',
      learnerCode: 'def add_item(cart=[]): cart.append(1)',
      tracebackError: 'AssertionError: Cart shared between calls',
      attemptsCount: 2,
      language: 'ta',
    };

    const prompt = buildSageSystemPrompt(ctx);
    expect(prompt).toContain('NEVER dump the full solution code');
    expect(prompt).toContain('Socratic Coaching');
    expect(prompt).toContain('Tanglish');
    expect(prompt).toContain('add_item(cart=[])');
    expect(prompt).toContain('AssertionError');
  });

  it('enforces Attempt-First Gate when learner has 0 attempts', async () => {
    const ctx: SageContext = {
      nodeId: 'p1-mutable-default',
      nodeTitle: 'Mutable Default Arguments',
      conceptSummary: 'Default arguments evaluated once',
      attemptsCount: 0,
      language: 'en',
    };

    const res = await querySage('dummy-key', 'Give me the solution', ctx);
    expect(res.isGated).toBe(true);
    expect(res.gateReason).toContain('Take a swing first');
    expect(res.content).toBe('');
  });

  it('provides multi-tier offline hint ladders', () => {
    const ladder = OFFLINE_HINT_LADDERS.default;
    expect(ladder.length).toBe(3);
    expect(ladder[0]).toContain('Tier 1');
    expect(ladder[1]).toContain('Tier 2');
    expect(ladder[2]).toContain('Tier 3');
  });
});
