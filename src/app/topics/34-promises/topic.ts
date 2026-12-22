import { Topic } from '@core/models/topic.model';

export const promisesTopic: Topic = {
  id: 34,
  slug: 'promises',
  title: 'Promises',
  part: 'async',
  level: 'core',
  hero: true,
  outline: [
    'why-promises', // Why promises
    'promise-states', // States: pending, fulfilled, rejected · ES2015
    'creating-promises', // new Promise and the executor
    'then-catch-finally', // then, catch, finally · ES2018
    'chaining', // Chaining: return values and nested promises
    'error-propagation', // Error propagation
    'unhandled-rejections', // Unhandled rejections
    'promisify', // Promisifying callback APIs
    'with-resolvers', // Promise.withResolvers · ES2024
    'promise-try', // Promise.try · ES2025
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built.
  lessons: [
    { slug: 'why-promises', title: 'Why promises' },
    { slug: 'promise-states', title: 'States: pending, fulfilled, rejected', es: 'es2015' },
    { slug: 'creating-promises', title: 'new Promise and the executor' },
    { slug: 'then-catch-finally', title: 'then, catch, finally', es: 'es2018' },
    { slug: 'chaining', title: 'Chaining: return values and nested promises' },
    { slug: 'error-propagation', title: 'Error propagation' },
    { slug: 'unhandled-rejections', title: 'Unhandled rejections' },
    { slug: 'promisify', title: 'Promisifying callback APIs' },
    { slug: 'with-resolvers', title: 'Promise.withResolvers', es: 'es2024' },
    { slug: 'promise-try', title: 'Promise.try', es: 'es2025' },
  ],
  content: () => import('./lessons'),
};
