import { describe, it, expect } from 'vitest';
import { fsrsEngine, Rating, State } from '../engine/fsrs';

describe('FSRS Spaced Repetition Engine', () => {
  it('creates an empty flashcard with New state', () => {
    const card = fsrsEngine.createNewCard(
      'card-1',
      'p1-mutable-defaults',
      'Why is def add(item, cart=[]) dangerous in Python?',
      'Lists are mutable objects created once at function definition time; calls share the same list instance.',
      'Def pannumbodhey oru list create aagidum, ellarukkum adhey list share aagum!'
    );

    expect(card.id).toBe('card-1');
    expect(card.cardState.state).toBe(State.New);
    expect(card.question).toContain('cart=[]');
  });

  it('schedules card transition when rated Good or Easy', () => {
    const card = fsrsEngine.createNewCard(
      'card-2',
      'p4-b-tree-index',
      'How does a B-Tree index speed up queries compared to a Full Table Scan?',
      'B-Tree reduces lookup time from O(N) to O(log N) through ordered tree traversal.',
      'Whole table search panna O(N), B-Tree branching panna O(log N) fast lookup!'
    );

    const now = new Date();
    const updatedGood = fsrsEngine.scheduleReview(card, Rating.Good, now);

    expect(updatedGood.cardState.state).not.toBe(State.New);
    expect(new Date(updatedGood.cardState.due).getTime()).toBeGreaterThanOrEqual(now.getTime());
    expect(updatedGood.lastReviewedAt).toBeDefined();

    const updatedEasy = fsrsEngine.scheduleReview(card, Rating.Easy, now);
    expect(updatedEasy.cardState.stability).toBeGreaterThan(0);
  });

  it('filters due cards accurately based on review timestamp', () => {
    const cardPast = fsrsEngine.createNewCard('past', 'n1', 'Q?', 'A', 'Nudge');
    // Set due date to 1 hour ago
    cardPast.cardState.due = new Date(Date.now() - 3600 * 1000);

    const cardFuture = fsrsEngine.createNewCard('future', 'n2', 'Q?', 'A', 'Nudge');
    // Set due date to tomorrow
    cardFuture.cardState.due = new Date(Date.now() + 86400 * 1000);

    const dueList = fsrsEngine.filterDueCards([cardPast, cardFuture]);
    expect(dueList.length).toBe(1);
    expect(dueList[0].id).toBe('past');
  });
});
