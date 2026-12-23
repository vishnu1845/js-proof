import { Topic } from '@core/models/topic.model';

export const arrayMethodsTopic: Topic = {
  id: 24,
  slug: 'array-methods',
  title: 'Array Methods',
  part: 'data',
  level: 'core',
  outline: [
    'for-each', // forEach (and why it can't break) · ES5
    'map', // map · ES5
    'filter', // filter · ES5
    'reduce', // reduce in depth · ES5
    'find-and-find-last', // find, findIndex, findLast · ES2023
    'some-and-every', // some and every · ES5
    'sort', // sort: default string order, comparators, stability · ES2019
    'copying-methods', // toSorted, toReversed, toSpliced, with · ES2023
    'group-by', // Object.groupBy and Map.groupBy · ES2024
    'chaining-methods', // Chaining & choosing the right method
    'map-parse-int', // The ["1","2","3"].map(parseInt) puzzle
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built.
  lessons: [
    { slug: 'for-each', title: "forEach (and why it can't break)" },
    { slug: 'map', title: 'map' },
    { slug: 'filter', title: 'filter' },
    { slug: 'reduce', title: 'reduce in depth' },
    { slug: 'find-and-find-last', title: 'find, findIndex, findLast', es: 'es2023' },
    { slug: 'some-and-every', title: 'some and every' },
    { slug: 'sort', title: 'sort: default string order, comparators, stability', es: 'es2019' },
    { slug: 'copying-methods', title: 'toSorted, toReversed, toSpliced, with', es: 'es2023' },
    { slug: 'group-by', title: 'Object.groupBy and Map.groupBy', es: 'es2024' },
    { slug: 'chaining-methods', title: 'Chaining & choosing the right method' },
    { slug: 'map-parse-int', title: 'The ["1","2","3"].map(parseInt) puzzle' },
  ],
  content: () => import('./lessons'),
};
