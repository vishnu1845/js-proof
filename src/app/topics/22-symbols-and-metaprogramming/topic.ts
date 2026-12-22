import { Topic } from '@core/models/topic.model';

export const symbolsAndMetaprogrammingTopic: Topic = {
  id: 22,
  slug: 'symbols-and-metaprogramming',
  title: 'Symbols, Proxy & Reflect',
  part: 'objects',
  level: 'advanced',
  outline: [
    'symbols-in-depth', // Symbols in depth · ES2015
    'well-known-symbols', // Well-known symbols · ES2015
    'proxy', // Proxy and traps · ES2015
    'reflect', // Reflect · ES2015
    'proxy-use-cases', // Validation, defaults, negative indexes, logging
    'reactivity-with-proxy', // Build tiny reactivity with Proxy
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built.
  lessons: [
    { slug: 'symbols-in-depth', title: 'Symbols in depth', es: 'es2015' },
    { slug: 'well-known-symbols', title: 'Well-known symbols', es: 'es2015' },
    { slug: 'proxy', title: 'Proxy and traps', es: 'es2015' },
    { slug: 'reflect', title: 'Reflect', es: 'es2015' },
    {
      slug: 'proxy-use-cases',
      title: 'Validation, defaults, negative indexes, logging',
      es: 'es2015',
    },
    { slug: 'reactivity-with-proxy', title: 'Build tiny reactivity with Proxy', es: 'es2015' },
  ],
  content: () => import('./lessons'),
};
