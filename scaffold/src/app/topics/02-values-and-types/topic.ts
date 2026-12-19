import { Topic } from '@core/models/topic.model';

export const valuesAndTypesTopic: Topic = {
  id: 2,
  slug: 'values-and-types',
  title: 'Values & Types',
  part: 'start',
  level: 'basic',
  outline: [
    'dynamic-typing',        // Dynamic typing: values have types, variables don't
    'seven-primitives',      // The 7 primitive types
    'primitives-vs-objects', // Primitives vs objects
    'typeof',                // typeof and its two famous quirks
    'null-vs-undefined',     // null vs undefined
    'wrapper-objects',       // Methods on primitives (wrapper objects)
    'symbol-basics',         // Symbol basics · ES2015
    'bigint-basics',         // BigInt basics · ES2020
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built,
  // and `content: () => import('./lessons')` with the first one.
  lessons: [],
};
