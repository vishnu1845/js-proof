import { Topic } from '@core/models/topic.model';

export const asyncAwaitTopic: Topic = {
  id: 36,
  slug: 'async-await',
  title: 'async / await',
  part: 'async',
  level: 'core',
  outline: [
    'async-functions',        // async functions always return a promise · ES2017
    'await',                  // What await really does
    'error-handling-async',   // try/catch with await
    'sequential-vs-parallel', // Sequential vs parallel awaits
    'await-in-loops',         // await in loops (and forEach)
    'top-level-await',        // Top-level await · ES2022
    'async-iteration',        // for await…of & async generators · ES2018
    'array-from-async',       // Array.fromAsync · ES2026
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built,
  // and `content: () => import('./lessons')` with the first one.
  lessons: [],
};
