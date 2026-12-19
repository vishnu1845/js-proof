import { Topic } from '@core/models/topic.model';

export const regularExpressionsTopic: Topic = {
  id: 29,
  slug: 'regular-expressions',
  title: 'Regular Expressions',
  part: 'data',
  level: 'core',
  outline: [
    'regex-basics',              // Literal vs RegExp(), test and exec
    'flags',                     // Flags: g i m s u y d v · ES2024
    'character-classes',         // Character classes & Unicode properties · ES2018
    'quantifiers',               // Quantifiers: greedy vs lazy
    'groups',                    // Groups, named groups & backreferences · ES2018
    'lookaround',                // Lookahead & lookbehind · ES2018
    'string-methods-with-regex', // match, matchAll, replace, split · ES2020
    'regexp-escape',             // RegExp.escape · ES2025
    'catastrophic-backtracking', // Catastrophic backtracking (ReDoS)
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built,
  // and `content: () => import('./lessons')` with the first one.
  lessons: [],
};
