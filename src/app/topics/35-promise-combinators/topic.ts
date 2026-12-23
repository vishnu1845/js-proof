import { Topic } from '@core/models/topic.model';

export const promiseCombinatorsTopic: Topic = {
  id: 35,
  slug: 'promise-combinators',
  title: 'Promise Combinators',
  part: 'async',
  level: 'core',
  outline: [
    'promise-all', // Promise.all · ES2015
    'promise-all-settled', // Promise.allSettled · ES2020
    'promise-any', // Promise.any & AggregateError · ES2021
    'promise-race', // Promise.race and timeouts · ES2015
    'choosing-a-combinator', // Which combinator when
    'concurrency-limit', // Running N at a time
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built.
  lessons: [
    { slug: 'promise-all', title: 'Promise.all', es: 'es2015' },
    { slug: 'promise-all-settled', title: 'Promise.allSettled', es: 'es2020' },
    { slug: 'promise-any', title: 'Promise.any and AggregateError', es: 'es2021' },
    { slug: 'promise-race', title: 'Promise.race and timeouts', es: 'es2015' },
    { slug: 'choosing-a-combinator', title: 'Which combinator when' },
    { slug: 'concurrency-limit', title: 'Running N at a time' },
  ],
  content: () => import('./lessons'),
};
