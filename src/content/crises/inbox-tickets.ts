import type { BilingualString } from '../../i18n/types';

export interface ClarifyingQuestion {
  id: string;
  question: BilingualString;
  pmAnswer: BilingualString;
  acceptanceCriterion: string;
}

export interface SprintTicket {
  id: string;
  sender: 'Priya (Founder)' | 'Karthik (Tech Lead)' | 'PagerAlert';
  priority: 'low' | 'medium' | 'high' | 'critical';
  title: BilingualString;
  body: BilingualString;
  status: 'todo' | 'in-progress' | 'done';
  phaseTag: string;
  associatedNodeId?: string;
  clarifyingQuestions?: ClarifyingQuestion[];
}

export const SPRINT_TICKETS: SprintTicket[] = [
  {
    id: 'ticket-1',
    sender: 'Priya (Founder)',
    priority: 'high',
    title: {
      en: 'Welcome to Hearthstack Labs! Set up your dev workstation',
      ta: 'Welcome to Hearthstack! Un dev desk setup pannu',
    },
    body: {
      en: 'Hey! Glad to have you as Intern #1. First priority is navigating the project structure and verifying your Python runtime setup.',
      ta: 'Welcome Intern #1! Modhalla project folders check panni Python runtime verify pannu.',
    },
    status: 'done',
    phaseTag: 'P0',
    associatedNodeId: 'p0-terminal-basics',
  },
  {
    id: 'ticket-2',
    sender: 'Karthik (Tech Lead)',
    priority: 'critical',
    title: {
      en: 'Fix cart memory leak in customer checkout service',
      ta: 'Checkout service-la cart leak aagudhu — fix pannu',
    },
    body: {
      en: 'Customer carts are leaking state into other sessions. Look into mutable default arguments in our cart service.',
      ta: 'Rendu customer-kum orey cart share aagudhu. Mutable default arguments check pannu.',
    },
    status: 'in-progress',
    phaseTag: 'P1',
    associatedNodeId: 'p1-mutable-defaults',
    clarifyingQuestions: [
      {
        id: 'q-cart-1',
        question: {
          en: 'Should callers be able to pass an existing cart list without us mutating their original list?',
          ta: 'Caller pass panra original list mutate aagama irukkanuma?',
        },
        pmAnswer: {
          en: 'Yes! Copy incoming lists defensively or create a fresh list when `cart is None`.',
          ta: 'Aama! `cart is None` na pudhu list create pannu, illana copy eduthu work pannu.',
        },
        acceptanceCriterion: 'Use cart=None sentinel + copy() to prevent cross-session state leaks',
      },
    ],
  },
  {
    id: 'ticket-3',
    sender: 'Karthik (Tech Lead)',
    priority: 'medium',
    title: {
      en: 'Review PR #104 & #112 from team before shipping',
      ta: 'PR #104 & #112 review panni merge pannu',
    },
    body: {
      en: 'Please inspect the diffs in Code Review Dojo. Catch mutable defaults, SQL injection, and blocking async calls before release.',
      ta: 'Code Review Dojo-la diffs check panni review feedback kudu.',
    },
    status: 'todo',
    phaseTag: 'P1',
  },
  {
    id: 'ticket-4',
    sender: 'Priya (Founder)',
    priority: 'high',
    title: {
      en: 'Build Kadai Orders Listing API (Needs Scoping!)',
      ta: 'Kadai Orders Listing API build pannu (Clarify Scope First!)',
    },
    body: {
      en: 'Customers need to view past orders fast. Ask Priya clarifying questions before implementing so you do not ship an unbounded query!',
      ta: 'Customers past orders paakanum. Code ezhudhum munna Priya kitta pagination & limits clarify pannunga!',
    },
    status: 'todo',
    phaseTag: 'P2/P3',
    associatedNodeId: 'p2-http-request-anatomy',
    clarifyingQuestions: [
      {
        id: 'q-ord-1',
        question: {
          en: 'What is the max page size if a client requests `/orders?limit=999999`?',
          ta: 'Client `/orders?limit=999999` ketta max limit enna vaikanum?',
        },
        pmAnswer: {
          en: 'Good catch! Cap `limit` at 50 (default 20) and reject negative offsets with HTTP 422.',
          ta: 'Super question! Max `limit=50` cap pannu, negative values-ku HTTP 422 return pannu.',
        },
        acceptanceCriterion: 'Enforce Pydantic Query(ge=1, le=50) pagination bounds',
      },
      {
        id: 'q-ord-2',
        question: {
          en: 'Should we return cursor tokens for deep order history instead of `OFFSET`?',
          ta: 'Deep history-ku `OFFSET` badhila cursor pagination podalama?',
        },
        pmAnswer: {
          en: 'Yes, keyset cursor on `(created_at, id)` avoids full scans during peak sales!',
          ta: 'Aama! Cursor pagination peak sale-la table scan thadukkum!',
        },
        acceptanceCriterion: 'Use cursor pagination or RFC-01 latency benchmark in Tradeoff Arena',
      },
    ],
  },
  {
    id: 'ticket-5',
    sender: 'PagerAlert',
    priority: 'critical',
    title: {
      en: 'ZeroDay Probing /orders with negative quantities!',
      ta: 'ZeroDay attack! /orders schema-va Pydantic v2 vachu lock pannu',
    },
    body: {
      en: 'ZeroDay sent negative qty payloads to Kadai API. Lock down Pydantic Field constraints and verify via HTTP/ASGI Tester.',
      ta: 'Malformed payloads-ku HTTP 422 varanum. Pydantic constraints check pannu.',
    },
    status: 'todo',
    phaseTag: 'P3',
    associatedNodeId: 'p3-pydantic-validation',
  },
];
