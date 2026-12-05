export interface DiagnosticQuestion {
  id: string;
  phaseTarget: 'P0' | 'P1';
  prompt: string;
  tanglishPrompt: string;
  options: {
    id: string;
    text: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}

export interface TestOutExam {
  phaseId: string;
  title: string;
  description: string;
  timeLimitMinutes: number;
  passingScorePercent: number; // 85%
  xpAward: number;
  questions: DiagnosticQuestion[];
}

export const ONBOARDING_DIAGNOSTIC: DiagnosticQuestion[] = [
  {
    id: 'diag-p0-git',
    phaseTarget: 'P0',
    prompt: 'What happens when you run `git merge feature` and both branches edited the same line of code?',
    tanglishPrompt: 'Rendu branch-layum ore line-a mathina Git merge pannumbodhu enna aagum?',
    options: [
      {
        id: 'opt-a',
        text: 'Git automatically deletes the feature branch changes',
        isCorrect: false,
        explanation: 'Git never silently drops your code.',
      },
      {
        id: 'opt-b',
        text: 'Git halts and inserts conflict markers (<<<<<<<, =======, >>>>>>>) for manual resolution',
        isCorrect: true,
        explanation: 'Git forces you to choose which change survives.',
      },
      {
        id: 'opt-c',
        text: 'The operating system crashes and corrupts the repository',
        isCorrect: false,
        explanation: 'Conflict resolution is standard Git operation.',
      },
    ],
  },
  {
    id: 'diag-p1-mutability',
    phaseTarget: 'P1',
    prompt: 'Given `a = [1, 2]`; `b = a`; `b.append(3)`. What is the value of `a`?',
    tanglishPrompt: '`a = [1, 2]`, `b = a`, `b.append(3)` pannuna `a` oda value enna?',
    options: [
      {
        id: 'opt-a',
        text: '[1, 2]',
        isCorrect: false,
        explanation: 'Python variables are references (pointers) to heap objects, not copies.',
      },
      {
        id: 'opt-b',
        text: '[1, 2, 3]',
        isCorrect: true,
        explanation: 'Both a and b point to the identical heap list memory address.',
      },
      {
        id: 'opt-c',
        text: 'TypeError: list assignment immutable',
        isCorrect: false,
        explanation: 'Lists are mutable in Python.',
      },
    ],
  },
  {
    id: 'diag-p1-dict-hash',
    phaseTarget: 'P1',
    prompt: 'Why must Python dictionary keys be immutable objects (like strings, ints, or tuples of ints)?',
    tanglishPrompt: 'Dict keys eppovume immutable-a irukanum, edhukku?',
    options: [
      {
        id: 'opt-a',
        text: 'Because dictionary values cannot be modified',
        isCorrect: false,
        explanation: 'Dict values can be anything mutable or immutable.',
      },
      {
        id: 'opt-b',
        text: 'Because keys need a stable __hash__() to locate the correct memory bucket in O(1) time',
        isCorrect: true,
        explanation: 'If a key mutated in place, its hash would change and the entry would be lost forever.',
      },
      {
        id: 'opt-c',
        text: 'Because Python saves dictionaries as read-only JSON on disk',
        isCorrect: false,
        explanation: 'Dictionaries are dynamic in-memory hash tables.',
      },
    ],
  },
];

export const PHASE_TEST_OUTS: Record<string, TestOutExam> = {
  P0: {
    phaseId: 'P0',
    title: 'P0 Test-Out: Desk Setup & Git Fluency',
    description: 'Prove terminal, Git branching, merge conflict resolution, and traceback literacy.',
    timeLimitMinutes: 15,
    passingScorePercent: 85,
    xpAward: 1200,
    questions: [
      ONBOARDING_DIAGNOSTIC[0],
      {
        id: 'test-p0-venv',
        phaseTarget: 'P0',
        prompt: 'Why do we create a Python virtual environment (.venv) for Kadai backend?',
        tanglishPrompt: 'Project-kku thaniya venv edhukku podurom?',
        options: [
          {
            id: 'opt-a',
            text: 'To isolate dependency versions and prevent system-wide package pollution',
            isCorrect: true,
            explanation: 'Isolates libraries specifically required by this project.',
          },
          {
            id: 'opt-b',
            text: 'To make Python run 10x faster using JIT compilation',
            isCorrect: false,
            explanation: 'Venvs do not change interpreter runtime execution speed.',
          },
        ],
      },
    ],
  },
  P1: {
    phaseId: 'P1',
    title: 'P1 Test-Out: Python Mastery & Memory Models',
    description: 'Prove aliasing, hashing, decorators, generators, and exception handling.',
    timeLimitMinutes: 20,
    passingScorePercent: 85,
    xpAward: 2500,
    questions: [
      ONBOARDING_DIAGNOSTIC[1],
      ONBOARDING_DIAGNOSTIC[2],
      {
        id: 'test-p1-gen',
        phaseTarget: 'P1',
        prompt: 'What is the primary memory benefit of using `yield` in a generator instead of returning a list?',
        tanglishPrompt: 'List return panradhukku badhila `yield` use panna memory-la enna advantage?',
        options: [
          {
            id: 'opt-a',
            text: 'Generators stream items lazily in O(1) memory instead of allocating the whole list at once',
            isCorrect: true,
            explanation: 'Lazy evaluation streams millions of records with constant RAM usage.',
          },
          {
            id: 'opt-b',
            text: 'Generators encrypt the data stream automatically',
            isCorrect: false,
            explanation: 'Generators are iterators, not cryptosystems.',
          },
        ],
      },
    ],
  },
};

export function evaluateDiagnostic(answers: Record<string, string>): {
  p0Passed: boolean;
  p1Passed: boolean;
  scorePercent: number;
  totalXpAwarded: number;
} {
  let p0Correct = 0;
  let p0Total = 0;
  let p1Correct = 0;
  let p1Total = 0;

  for (const q of ONBOARDING_DIAGNOSTIC) {
    const selected = answers[q.id];
    const isCorrect = q.options.find((opt) => opt.id === selected)?.isCorrect ?? false;

    if (q.phaseTarget === 'P0') {
      p0Total++;
      if (isCorrect) p0Correct++;
    } else {
      p1Total++;
      if (isCorrect) p1Correct++;
    }
  }

  const p0Passed = p0Total > 0 && (p0Correct / p0Total) >= 0.85;
  const p1Passed = p1Total > 0 && (p1Correct / p1Total) >= 0.85;

  let totalXpAwarded = 0;
  if (p0Passed) totalXpAwarded += 1200;
  if (p1Passed) totalXpAwarded += 2500;

  const totalScore = (p0Correct + p1Correct) / ONBOARDING_DIAGNOSTIC.length * 100;

  return {
    p0Passed,
    p1Passed,
    scorePercent: Math.round(totalScore),
    totalXpAwarded,
  };
}
