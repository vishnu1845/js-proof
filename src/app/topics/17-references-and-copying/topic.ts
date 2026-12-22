import { Topic } from '@core/models/topic.model';

export const referencesAndCopyingTopic: Topic = {
  id: 17,
  slug: 'references-and-copying',
  title: 'References & Copying',
  part: 'objects',
  level: 'core',
  outline: [
    'value-vs-reference', // Copy by value vs by reference
    'mutation-traps', // Mutation through shared references
    'comparing-objects', // Comparing objects
    'shallow-copy', // Shallow copy: spread & Object.assign · ES2018
    'deep-copy', // Deep copy: structuredClone · Web API
    'json-copy-trap', // Why JSON copying loses data
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built.
  lessons: [
    { slug: 'value-vs-reference', title: 'Copy by value vs by reference', es: 'es2015' },
    { slug: 'mutation-traps', title: 'Mutation through shared references', es: 'es2023' },
    { slug: 'comparing-objects', title: 'Comparing objects', es: 'es2022' },
    { slug: 'shallow-copy', title: 'Shallow copy: spread & Object.assign', es: 'es2018' },
    { slug: 'deep-copy', title: 'Deep copy: structuredClone', es: 'web' },
    { slug: 'json-copy-trap', title: 'Why JSON copying loses data', es: 'es2020' },
  ],
  content: () => import('./lessons'),
};
