import { Topic } from '@core/models/topic.model';

export const arrayMethodsTopic: Topic = {
  id: 24,
  slug: 'array-methods',
  title: 'Array Methods',
  part: 'data',
  level: 'core',
  outline: [
    'for-each',           // forEach (and why it can't break) · ES5
    'map',                // map · ES5
    'filter',             // filter · ES5
    'reduce',             // reduce in depth · ES5
    'find-and-find-last', // find, findIndex, findLast · ES2023
    'some-and-every',     // some and every · ES5
    'sort',               // sort: default string order, comparators, stability · ES2019
    'copying-methods',    // toSorted, toReversed, toSpliced, with · ES2023
    'group-by',           // Object.groupBy and Map.groupBy · ES2024
    'chaining-methods',   // Chaining & choosing the right method
    'map-parse-int',      // The ["1","2","3"].map(parseInt) puzzle
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built,
  // and `content: () => import('./lessons')` with the first one.
  lessons: [],
};
