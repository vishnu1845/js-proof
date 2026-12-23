import { Topic } from '@core/models/topic.model';

export const regularExpressionsTopic: Topic = {
  id: 29,
  slug: 'regular-expressions',
  title: 'Regular Expressions',
  part: 'data',
  level: 'core',
  outline: [
    'regex-basics', // Literal vs RegExp(), test and exec
    'flags', // Flags: g i m s u y d v · ES2024
    'character-classes', // Character classes & Unicode properties · ES2018
    'quantifiers', // Quantifiers: greedy vs lazy
    'groups', // Groups, named groups & backreferences · ES2018
    'lookaround', // Lookahead & lookbehind · ES2018
    'string-methods-with-regex', // match, matchAll, replace, split · ES2020
    'regexp-escape', // RegExp.escape · ES2025
    'catastrophic-backtracking', // Catastrophic backtracking (ReDoS)
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built.
  lessons: [
    { slug: 'regex-basics', title: 'Literal vs RegExp(), test and exec' },
    { slug: 'flags', title: 'Flags: g i m s u y d v', es: 'es2024' },
    { slug: 'character-classes', title: 'Character classes and Unicode properties', es: 'es2018' },
    { slug: 'quantifiers', title: 'Quantifiers: greedy vs lazy' },
    { slug: 'groups', title: 'Groups, named groups and backreferences', es: 'es2018' },
    { slug: 'lookaround', title: 'Lookahead and lookbehind', es: 'es2018' },
    { slug: 'string-methods-with-regex', title: 'match, matchAll, replace, split', es: 'es2020' },
    { slug: 'regexp-escape', title: 'RegExp.escape', es: 'es2025' },
    { slug: 'catastrophic-backtracking', title: 'Catastrophic backtracking' },
  ],
  content: () => import('./lessons'),
};
