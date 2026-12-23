import { Topic } from '@core/models/topic.model';

export const asyncAwaitTopic: Topic = {
  id: 36,
  slug: 'async-await',
  title: 'async / await',
  part: 'async',
  level: 'core',
  outline: [
    'async-functions', // async functions always return a promise · ES2017
    'await', // What await really does
    'error-handling-async', // try/catch with await
    'sequential-vs-parallel', // Sequential vs parallel awaits
    'await-in-loops', // await in loops (and forEach)
    'top-level-await', // Top-level await · ES2022
    'async-iteration', // for await…of & async generators · ES2018
    'array-from-async', // Array.fromAsync · ES2026
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built.
  lessons: [
    { slug: 'async-functions', title: 'async functions always return a promise', es: 'es2017' },
    { slug: 'await', title: 'What await really does', es: 'es2017' },
    { slug: 'error-handling-async', title: 'try/catch with await' },
    { slug: 'sequential-vs-parallel', title: 'Sequential vs parallel awaits' },
    { slug: 'await-in-loops', title: 'await in loops (and forEach)' },
    { slug: 'top-level-await', title: 'Top-level await', es: 'es2022' },
    { slug: 'async-iteration', title: 'for await…of and async generators', es: 'es2018' },
    { slug: 'array-from-async', title: 'Array.fromAsync', es: 'es2026' },
  ],
  content: () => import('./lessons'),
};
