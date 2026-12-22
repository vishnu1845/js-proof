import { Topic } from '@core/models/topic.model';

export const destructuringSpreadRestTopic: Topic = {
  id: 18,
  slug: 'destructuring-spread-rest',
  title: 'Destructuring, Spread & Rest',
  part: 'objects',
  level: 'basic',
  outline: [
    'array-destructuring', // Array destructuring · ES2015
    'object-destructuring', // Object destructuring: rename & defaults · ES2015
    'nested-destructuring', // Nested destructuring
    'destructuring-parameters', // Destructuring in parameters
    'spread', // Spread in arrays, objects and calls · ES2018
    'rest-in-destructuring', // Rest in destructuring · ES2018
    'swap-and-tricks', // Swapping and other everyday tricks
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built.
  lessons: [
    { slug: 'array-destructuring', title: 'Array destructuring', es: 'es2015' },
    {
      slug: 'object-destructuring',
      title: 'Object destructuring: rename & defaults',
      es: 'es2015',
    },
    { slug: 'nested-destructuring', title: 'Nested destructuring', es: 'es2015' },
    { slug: 'destructuring-parameters', title: 'Destructuring in parameters', es: 'es2020' },
    { slug: 'spread', title: 'Spread in arrays, objects and calls', es: 'es2018' },
    { slug: 'rest-in-destructuring', title: 'Rest in destructuring', es: 'es2018' },
    { slug: 'swap-and-tricks', title: 'Swapping and other everyday tricks', es: 'es2018' },
  ],
  content: () => import('./lessons'),
};
