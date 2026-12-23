import { TopicContent } from '@core/models/topic.model';

// Topic 48 · What's New: ES2015 → ES2027: the heavy part of each finished lesson.
export default {
  es2015: {
    notes: () => import('./es2015/notes.md'),
    exercises: () => import('./es2015/exercises'),
    mdn: 'https://tc39.es/ecma262/2015/',
  },
  'es2016-to-es2019': {
    notes: () => import('./es2016-to-es2019/notes.md'),
    exercises: () => import('./es2016-to-es2019/exercises'),
    mdn: 'https://github.com/tc39/proposals/blob/main/finished-proposals.md',
  },
  'es2020-to-es2022': {
    notes: () => import('./es2020-to-es2022/notes.md'),
    exercises: () => import('./es2020-to-es2022/exercises'),
    mdn: 'https://github.com/tc39/proposals/blob/main/finished-proposals.md',
  },
  'es2023-to-es2025': {
    notes: () => import('./es2023-to-es2025/notes.md'),
    exercises: () => import('./es2023-to-es2025/exercises'),
    mdn: 'https://github.com/tc39/proposals/blob/main/finished-proposals.md',
  },
  es2026: {
    notes: () => import('./es2026/notes.md'),
    exercises: () => import('./es2026/exercises'),
    mdn: 'https://github.com/tc39/proposals/blob/main/finished-proposals.md',
  },
  'using-declarations': {
    notes: () => import('./using-declarations/notes.md'),
    exercises: () => import('./using-declarations/exercises'),
    mdn: 'https://github.com/tc39/proposal-explicit-resource-management',
  },
  'es2027-iterators-and-more': {
    notes: () => import('./es2027-iterators-and-more/notes.md'),
    exercises: () => import('./es2027-iterators-and-more/exercises'),
    mdn: 'https://github.com/tc39/proposals/blob/main/finished-proposals.md',
  },
  'proposals-to-watch': {
    notes: () => import('./proposals-to-watch/notes.md'),
    exercises: () => import('./proposals-to-watch/exercises'),
    mdn: 'https://github.com/tc39/proposals',
  },
} satisfies TopicContent;
