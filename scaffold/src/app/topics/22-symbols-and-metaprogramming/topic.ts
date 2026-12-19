import { Topic } from '@core/models/topic.model';

export const symbolsAndMetaprogrammingTopic: Topic = {
  id: 22,
  slug: 'symbols-and-metaprogramming',
  title: 'Symbols, Proxy & Reflect',
  part: 'objects',
  level: 'advanced',
  outline: [
    'symbols-in-depth',      // Symbols in depth · ES2015
    'well-known-symbols',    // Well-known symbols · ES2015
    'proxy',                 // Proxy and traps · ES2015
    'reflect',               // Reflect · ES2015
    'proxy-use-cases',       // Validation, defaults, negative indexes, logging
    'reactivity-with-proxy', // Build tiny reactivity with Proxy
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built,
  // and `content: () => import('./lessons')` with the first one.
  lessons: [],
};
