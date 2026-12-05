import type { ConceptNode } from '../types';
import { AA_FOUNDATIONS_NODES } from './aa-foundations';
import { AA_CORE_NODES } from './aa-core-structures';
import { AA_EXTENDED_NODES } from './aa-extended';

const BASE_ALGORITHM_ARENA_NODES: Record<string, ConceptNode> = {
  'algo-two-sum': {
    id: 'algo-two-sum',
    phase: 'P1',
    track: 'algorithm-arena',
    title: {
      en: 'Two Sum: Hash Map Complement Lookup',
      ta: 'Two Sum: Hash Map Complement Lookup',
    },
    estimatedMinutes: 20,
    kadaiTieIn: 'Find pairs of Kadai items that add up to a Diwali gift card budget in O(N) time.',
    prerequisites: ['p1-dicts-sets'],
    tags: ['dsa', 'hash-map', 'two-sum', 'arrays', 'big-o'],
    playFirstHook: {
      engine: 'quick-poke',
      prompt: {
        en: 'Given prices [20, 70, 110, 150] and target 90, find indices that sum to target.',
        ta: 'Prices [20, 70, 110, 150] and target 90. Indices [0, 1] return pannanum.',
      },
      initialSnippet: 'def two_sum(nums, target):\n    seen = {}\n    for i, num in enumerate(nums):\n        diff = target - num\n        if diff in seen:\n            return [seen[diff], i]\n        seen[num] = i\n\nprint(two_sum([20, 70, 110, 150], 90))',
    },
    concept: {
      plain: {
        en: 'Instead of brute-forcing all pairs with nested loops in O(N²), store each number\'s index in a hash map as you iterate. Check if `target - num` exists in O(1) time.',
        ta: 'O(N²) nested loops pottu thedaama, hash map-la iterate panra numbers-a store panni `target - num` O(1)-la theduna O(N) linear time-la solution mudinjidum.',
      },
      analogy: {
        en: 'Like a Kadai customer shopping with a Rs.100 coupon: they pick up a Rs.30 oil packet, and immediately look for a Rs.70 item on the shelf.',
        ta: 'Rs.100 coupon vechu Kadai-la shop panra maathiri: Rs.30 item edutha udane Rs.70 item theduradhu.',
      },
      tanglishCard: {
        en: 'Hash map lookups are O(1) average time. One pass over N elements gives O(N) total time complexity and O(N) space.',
        ta: 'Hash map lookup O(1) instant speed. Ore pass-la O(N) time and O(N) memory!',
      },
      cheatSheet: [
        { term: 'Two Sum', fullForm: 'Pair Sum Problem', meaning: 'Find two numbers in a list that add up to a specific target number', badge: 'DSA Classic' },
        { term: 'Complement', fullForm: 'target - current_number', meaning: 'The exact partner number needed to reach the target sum', badge: 'Math' },
        { term: 'Hash Map Lookup', fullForm: 'O(1) Instant Check', meaning: 'Checking if the partner number was already seen in a dictionary', badge: 'Speed' },
      ],
      tinkerSnippet: 'seen = {20: 0}\ntarget = 90\nnum = 70\nprint("Complement found?", (target - num) in seen)',
    },
    predictOutput: {
      snippet: 'nums = [3, 3]\ntarget = 6\n# What indices are returned?',
      question: {
        en: 'What indices sum to 6?',
        ta: 'Entha indices sum 6 tharum?',
      },
      options: [
        { en: '[0, 1]', ta: '[0, 1]' },
        { en: '[0, 0]', ta: '[0, 0]' },
        { en: 'None', ta: 'None' },
      ],
      answer: 0,
      feedback: {
        en: 'Correct! The first 3 is stored at index 0, and the second 3 matches the complement at index 1.',
        ta: 'Super! Modhal 3 index 0-la store aagum, second 3 index 1-la match aagum.',
      },
    },
    workedExample: {
      title: {
        en: 'O(N) One-Pass Hash Table Implementation',
        ta: 'O(N) One-Pass Hash Table Implementation',
      },
      code: 'def two_sum(nums: list[int], target: int) -> list[int]:\n    lookup = {}\n    for i, val in enumerate(nums):\n        complement = target - val\n        if complement in lookup:\n            return [lookup[complement], i]\n        lookup[val] = i\n    return []',
      steps: [
        {
          line: 2,
          explanation: {
            en: 'Dictionary maps number value to its array index.',
            ta: 'Value to index map panna dictionary initialize panrom.',
          },
        },
        {
          line: 4,
          explanation: {
            en: 'Compute what matching number is required to hit target.',
            ta: 'Target reach panna innum evlo number thevai nu calculate panrom.',
          },
        },
        {
          line: 5,
          explanation: {
            en: 'Check if that complement has already been seen in O(1) time.',
            ta: 'Complement already paathom nu O(1) time-la check panrom.',
          },
        },
      ],
    },
    parsons: {
      prompt: {
        en: 'Assemble the O(N) Two Sum algorithm.',
        ta: 'O(N) Two Sum algorithm steps-a order pannunga.',
      },
      scrambledBlocks: [
        { id: 't1', code: 'def two_sum(nums, target):' },
        { id: 't2', code: '    seen = {}' },
        { id: 't3', code: '    for i, num in enumerate(nums):' },
        { id: 't4', code: '        diff = target - num' },
        { id: 't5', code: '        if diff in seen:' },
        { id: 't6', code: '            return [seen[diff], i]' },
        { id: 't7', code: '        seen[num] = i' },
      ],
      canonicalOrder: ['t1', 't2', 't3', 't4', 't5', 't6', 't7'],
    },
    gap: {
      prompt: {
        en: 'Fill in the complement formula.',
        ta: 'Complement calculate panna formula fill pannunga.',
      },
      starterCode: 'diff = ___BLANK_1___ - num',
      solutionCode: 'diff = target - num',
      blanks: [
        { id: 'b1', placeholder: 'target variable', expected: 'target' },
      ],
    },
    freeCode: {
      starter: 'def two_sum(nums: list[int], target: int) -> list[int]:\n    # Implement O(N) Two Sum\n    pass',
      solution: 'def two_sum(nums: list[int], target: int) -> list[int]:\n    seen = {}\n    for i, n in enumerate(nums):\n        if target - n in seen:\n            return [seen[target - n], i]\n        seen[n] = i\n    return []',
      hints: [
        { en: 'Use a dictionary to remember seen values and their indices.', ta: 'Seen values and indices-a dict-la store pannunga.' },
      ],
    },
    explainItBack: {
      prompt: {
        en: 'Why is the hash map approach O(N) time complexity compared to the brute force O(N²) approach?',
        ta: 'Brute force O(N²)-a vida Hash map edhukku O(N) time complexity?',
      },
      rubricModelAnswer: {
        en: 'Brute force checks every element against every other element using nested loops (N * N). The hash map does a single linear pass and uses O(1) hash bucket lookups.',
        ta: 'Brute force nested loop pottu N*N check pannum. Hash map ore loop-la O(1) dict lookup vechu O(N)-la mudichidum.',
      },
      keyPoints: [
        { en: 'Hash map trades O(N) space to reduce time from O(N²) to O(N)', ta: 'Memory trade-off panni O(N)-kku speedup pannudhu' },
        { en: 'Avoids nested loops through constant-time complement lookups', ta: 'Nested loops avoid pannudhu' },
      ],
    },
    masteryCheck: {
      passMark: 0.85,
      challenge: {
        prompt: {
          en: 'What is the space complexity of the optimal Two Sum algorithm?',
          ta: 'Optimal Two Sum algorithm-oda space complexity enna?',
        },
        snippet: 'seen = {}  # Stores at most N numbers',
        options: [
          { en: 'O(N), because in the worst case all numbers are stored in the hash map before a pair is found', ta: 'O(N), worst case-la ella numbers-ayum hash map-la vachirukum' },
          { en: 'O(1) constant space', ta: 'O(1) constant space' },
          { en: 'O(N²)', ta: 'O(N²)' },
        ],
        answer: 0,
        explanation: {
          en: 'Storing seen numbers in a dictionary takes linear memory O(N).',
          ta: 'Dictionary linear space O(N) edukkum.',
        },
      },
      codeChallenge: {
        prompt: {
          en: 'Write `two_sum(nums: list[int], target: int) -> list[int]` returning the 2 distinct indices summing to `target` in O(N) time.',
          ta: 'O(N) dict lookup vechu `two_sum(nums, target)` exact 2 indices return pannunga.',
        },
        starter: 'def two_sum(nums: list[int], target: int) -> list[int]:\n    pass\n',
        solution: 'def two_sum(nums: list[int], target: int) -> list[int]:\n    seen: dict[int, int] = {}\n    for i, num in enumerate(nums):\n        need = target - num\n        if need in seen:\n            return [seen[need], i]\n        seen[num] = i\n    return []\n',
        visibleTests: 'assert two_sum([20, 70, 110, 150], 90) == [0, 1]',
        hiddenTests: 'assert two_sum([3, 3], 6) == [0, 1]\nassert two_sum([1, 2, 3], 99) == []',
        astRules: { required: ['FunctionDef', 'For'] },
      },
    },
    fsrsCard: {
      front: {
        en: 'What is the optimal time and space complexity of Two Sum using a hash table?',
        ta: 'Hash table Two Sum optimal time and space complexity enna?',
      },
      back: {
        en: 'Time: O(N), Space: O(N).',
        ta: 'Time: O(N), Space: O(N).',
      },
    },
    notYet: {
      altExplanation: {
        en: 'Think of looking for a puzzle piece: instead of trying every piece against every piece, you write down what shape you need and scan once.',
        ta: 'Puzzle piece theduradhu maathiri: thevaiyana shape note panni ore thadava theduradhu.',
      },
    },
  },
};

export const ALGORITHM_ARENA_NODES: Record<string, ConceptNode> = {
  ...BASE_ALGORITHM_ARENA_NODES,
  ...AA_FOUNDATIONS_NODES,
  ...AA_CORE_NODES,
  ...AA_EXTENDED_NODES,
};
