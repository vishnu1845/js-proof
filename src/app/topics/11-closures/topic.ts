import { Topic } from '@core/models/topic.model';

export const closuresTopic: Topic = {
  id: 11,
  slug: 'closures',
  title: 'Scope Chain & Closures',
  part: 'functions',
  level: 'core',
  hero: true,
  outline: [
    'lexical-scope', // Lexical scope
    'scope-chain', // The scope chain
    'what-is-a-closure', // What a closure is
    'private-state', // Private state with closures
    'closures-in-loops', // Closures in loops: var vs let
    'module-pattern', // The module pattern
    'closure-use-cases', // Real uses: once, memoize, counters, config
    'closures-and-memory', // Closures and memory
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built.
  lessons: [
    { slug: 'lexical-scope', title: 'Lexical scope', es: 'es2015' },
    { slug: 'scope-chain', title: 'The scope chain', es: 'es2015' },
    { slug: 'what-is-a-closure', title: 'What a closure is', es: 'es2015' },
    { slug: 'private-state', title: 'Private state with closures', es: 'es2022' },
    { slug: 'closures-in-loops', title: 'Closures in loops: var vs let', es: 'es2015' },
    { slug: 'module-pattern', title: 'The module pattern', es: 'es2015' },
    {
      slug: 'closure-use-cases',
      title: 'Real uses: once, memoize, counters, config',
      es: 'es2015',
    },
    { slug: 'closures-and-memory', title: 'Closures and memory', es: 'es2015' },
  ],
  content: () => import('./lessons'),
};
