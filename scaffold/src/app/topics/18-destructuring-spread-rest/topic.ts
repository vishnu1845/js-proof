import { Topic } from '@core/models/topic.model';

export const destructuringSpreadRestTopic: Topic = {
  id: 18,
  slug: 'destructuring-spread-rest',
  title: 'Destructuring, Spread & Rest',
  part: 'objects',
  level: 'basic',
  outline: [
    'array-destructuring',      // Array destructuring · ES2015
    'object-destructuring',     // Object destructuring: rename & defaults · ES2015
    'nested-destructuring',     // Nested destructuring
    'destructuring-parameters', // Destructuring in parameters
    'spread',                   // Spread in arrays, objects and calls · ES2018
    'rest-in-destructuring',    // Rest in destructuring · ES2018
    'swap-and-tricks',          // Swapping and other everyday tricks
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built,
  // and `content: () => import('./lessons')` with the first one.
  lessons: [],
};
