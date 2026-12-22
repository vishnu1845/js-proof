import { Topic } from '@core/models/topic.model';

export const objectsTopic: Topic = {
  id: 16,
  slug: 'objects',
  title: 'Objects',
  part: 'objects',
  level: 'basic',
  outline: [
    'object-literals', // Object literals, shorthand & computed keys · ES2015
    'property-access', // Dot vs bracket access
    'checking-properties', // in, hasOwnProperty and Object.hasOwn · ES2022
    'deleting-properties', // delete and its traps
    'property-order', // Property order rules
    'keys-values-entries', // Object.keys, values, entries, fromEntries · ES2017
    'optional-chaining', // Optional chaining ?. · ES2020
    'object-methods', // Methods & method shorthand · ES2015
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built.
  lessons: [
    { slug: 'object-literals', title: 'Object literals, shorthand & computed keys', es: 'es2015' },
    { slug: 'property-access', title: 'Dot vs bracket access', es: 'es2020' },
    { slug: 'checking-properties', title: 'in, hasOwnProperty and Object.hasOwn', es: 'es2022' },
    { slug: 'deleting-properties', title: 'delete and its traps', es: 'es2018' },
    { slug: 'property-order', title: 'Property order rules', es: 'es2015' },
    {
      slug: 'keys-values-entries',
      title: 'Object.keys, values, entries, fromEntries',
      es: 'es2019',
    },
    { slug: 'optional-chaining', title: 'Optional chaining ?.', es: 'es2020' },
    { slug: 'object-methods', title: 'Methods & method shorthand', es: 'es2015' },
  ],
  content: () => import('./lessons'),
};
