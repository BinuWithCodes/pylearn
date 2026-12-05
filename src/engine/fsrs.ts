import { fsrs, generatorParameters, createEmptyCard, Rating, State, type Card, type RecordLogItem } from 'ts-fsrs';

export interface FlashCard {
  id: string;
  nodeId: string;
  question: string;
  answer: string;
  tanglishNudge: string;
  cardState: Card;
  lastReviewedAt?: string;
}

export { Rating, State, type Card, type RecordLogItem };

export class FSRSEngine {
  private f: ReturnType<typeof fsrs>;

  constructor() {
    const params = generatorParameters({
      enable_fuzz: false,
      request_retention: 0.9,
    });
    this.f = fsrs(params);
  }

  public createNewCard(id: string, nodeId: string, question: string, answer: string, tanglishNudge: string): FlashCard {
    const emptyCard = createEmptyCard(new Date());
    return {
      id,
      nodeId,
      question,
      answer,
      tanglishNudge,
      cardState: emptyCard,
    };
  }

  public scheduleReview(card: FlashCard, rating: Rating, reviewDate: Date = new Date()): FlashCard {
    const schedulingCards = this.f.repeat(card.cardState, reviewDate);
    let updatedCardState: Card;

    switch (rating) {
      case Rating.Again:
        updatedCardState = schedulingCards[Rating.Again].card;
        break;
      case Rating.Hard:
        updatedCardState = schedulingCards[Rating.Hard].card;
        break;
      case Rating.Good:
        updatedCardState = schedulingCards[Rating.Good].card;
        break;
      case Rating.Easy:
        updatedCardState = schedulingCards[Rating.Easy].card;
        break;
      default:
        updatedCardState = schedulingCards[Rating.Good].card;
    }

    return {
      ...card,
      cardState: updatedCardState,
      lastReviewedAt: reviewDate.toISOString(),
    };
  }

  public isDue(card: FlashCard, asOfDate: Date = new Date()): boolean {
    const dueTime = new Date(card.cardState.due).getTime();
    return dueTime <= asOfDate.getTime();
  }

  public filterDueCards(cards: FlashCard[], asOfDate: Date = new Date()): FlashCard[] {
    return cards.filter((card) => this.isDue(card, asOfDate));
  }
}

export const fsrsEngine = new FSRSEngine();
