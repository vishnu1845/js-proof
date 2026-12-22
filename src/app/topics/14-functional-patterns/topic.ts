import { Topic } from '@core/models/topic.model';

export const functionalPatternsTopic: Topic = {
  id: 14,
  slug: 'functional-patterns',
  title: 'Higher-Order Functions & Functional Patterns',
  part: 'functions',
  level: 'core',
  outline: [
    'higher-order-functions', // Higher-order functions
    'pure-functions', // Pure functions & side effects
    'immutability', // Immutability in practice
    'currying', // Currying
    'compose-and-pipe', // compose and pipe
    'memoization', // Memoization
    'declarative-vs-imperative', // Declarative vs imperative
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built.
  lessons: [
    { slug: 'higher-order-functions', title: 'Higher-order functions' },
    { slug: 'pure-functions', title: 'Pure functions & side effects' },
    { slug: 'immutability', title: 'Immutability in practice' },
    { slug: 'currying', title: 'Currying' },
    { slug: 'compose-and-pipe', title: 'compose and pipe' },
    { slug: 'memoization', title: 'Memoization' },
    { slug: 'declarative-vs-imperative', title: 'Declarative vs imperative' },
  ],
  content: () => import('./lessons'),
};
