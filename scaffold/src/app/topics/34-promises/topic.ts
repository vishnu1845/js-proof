import { Topic } from '@core/models/topic.model';

export const promisesTopic: Topic = {
  id: 34,
  slug: 'promises',
  title: 'Promises',
  part: 'async',
  level: 'core',
  hero: true,
  outline: [
    'why-promises',         // Why promises
    'promise-states',       // States: pending, fulfilled, rejected · ES2015
    'creating-promises',    // new Promise and the executor
    'then-catch-finally',   // then, catch, finally · ES2018
    'chaining',             // Chaining: return values and nested promises
    'error-propagation',    // Error propagation
    'unhandled-rejections', // Unhandled rejections
    'promisify',            // Promisifying callback APIs
    'with-resolvers',       // Promise.withResolvers · ES2024
    'promise-try',          // Promise.try · ES2025
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built,
  // and `content: () => import('./lessons')` with the first one.
  lessons: [],
};
