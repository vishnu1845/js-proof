import { Topic } from '@core/models/topic.model';

export const objectsTopic: Topic = {
  id: 16,
  slug: 'objects',
  title: 'Objects',
  part: 'objects',
  level: 'basic',
  outline: [
    'object-literals',     // Object literals, shorthand & computed keys · ES2015
    'property-access',     // Dot vs bracket access
    'checking-properties', // in, hasOwnProperty and Object.hasOwn · ES2022
    'deleting-properties', // delete and its traps
    'property-order',      // Property order rules
    'keys-values-entries', // Object.keys, values, entries, fromEntries · ES2017
    'optional-chaining',   // Optional chaining ?. · ES2020
    'object-methods',      // Methods & method shorthand · ES2015
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built,
  // and `content: () => import('./lessons')` with the first one.
  lessons: [],
};
