import { Topic } from '@core/models/topic.model';

export const functionalPatternsTopic: Topic = {
  id: 14,
  slug: 'functional-patterns',
  title: 'Higher-Order Functions & Functional Patterns',
  part: 'functions',
  level: 'core',
  outline: [
    'higher-order-functions',    // Higher-order functions
    'pure-functions',            // Pure functions & side effects
    'immutability',              // Immutability in practice
    'currying',                  // Currying
    'compose-and-pipe',          // compose and pipe
    'memoization',               // Memoization
    'declarative-vs-imperative', // Declarative vs imperative
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built,
  // and `content: () => import('./lessons')` with the first one.
  lessons: [],
};
