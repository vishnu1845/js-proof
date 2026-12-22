import { Topic } from '@core/models/topic.model';

export const valuesAndTypesTopic: Topic = {
  id: 2,
  slug: 'values-and-types',
  title: 'Values & Types',
  part: 'start',
  level: 'basic',
  outline: [
    'dynamic-typing', // Dynamic typing: values have types, variables don't
    'seven-primitives', // The 7 primitive types
    'primitives-vs-objects', // Primitives vs objects
    'typeof', // typeof and its two famous quirks
    'null-vs-undefined', // null vs undefined
    'wrapper-objects', // Methods on primitives (wrapper objects)
    'symbol-basics', // Symbol basics · ES2015
    'bigint-basics', // BigInt basics · ES2020
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built.
  lessons: [
    {
      slug: 'dynamic-typing',
      title: "Dynamic typing: values have types, variables don't",
      es: 'es2015',
    },
    { slug: 'seven-primitives', title: 'The 7 primitive types', es: 'es2020' },
    { slug: 'primitives-vs-objects', title: 'Primitives vs objects', es: 'es2015' },
    { slug: 'typeof', title: 'typeof and its two famous quirks', es: 'es2020' },
    { slug: 'null-vs-undefined', title: 'null vs undefined', es: 'es2020' },
    { slug: 'wrapper-objects', title: 'Methods on primitives (wrapper objects)', es: 'es2015' },
    { slug: 'symbol-basics', title: 'Symbol basics', es: 'es2015' },
    { slug: 'bigint-basics', title: 'BigInt basics', es: 'es2020' },
  ],
  content: () => import('./lessons'),
};
