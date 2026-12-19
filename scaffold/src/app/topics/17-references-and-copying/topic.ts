import { Topic } from '@core/models/topic.model';

export const referencesAndCopyingTopic: Topic = {
  id: 17,
  slug: 'references-and-copying',
  title: 'References & Copying',
  part: 'objects',
  level: 'core',
  outline: [
    'value-vs-reference', // Copy by value vs by reference
    'mutation-traps',     // Mutation through shared references
    'comparing-objects',  // Comparing objects
    'shallow-copy',       // Shallow copy: spread & Object.assign · ES2018
    'deep-copy',          // Deep copy: structuredClone · Web API
    'json-copy-trap',     // Why JSON copying loses data
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built,
  // and `content: () => import('./lessons')` with the first one.
  lessons: [],
};
