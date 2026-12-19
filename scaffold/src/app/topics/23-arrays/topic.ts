import { Topic } from '@core/models/topic.model';

export const arraysTopic: Topic = {
  id: 23,
  slug: 'arrays',
  title: 'Arrays',
  part: 'data',
  level: 'basic',
  outline: [
    'creating-arrays',          // Creating arrays: literal, Array.from, Array.of · ES2015
    'length-and-holes',         // length and sparse arrays
    'add-and-remove',           // push, pop, shift, unshift
    'slice-vs-splice',          // slice vs splice
    'finding-items',            // indexOf vs includes (NaN!) · ES2016
    'at-method',                // at() and negative indexes · ES2022
    'flat-and-flatmap',         // flat and flatMap · ES2019
    'array-like-and-iterables', // Array-likes vs iterables
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built,
  // and `content: () => import('./lessons')` with the first one.
  lessons: [],
};
