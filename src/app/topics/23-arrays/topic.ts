import { Topic } from '@core/models/topic.model';

export const arraysTopic: Topic = {
  id: 23,
  slug: 'arrays',
  title: 'Arrays',
  part: 'data',
  level: 'basic',
  outline: [
    'creating-arrays', // Creating arrays: literal, Array.from, Array.of · ES2015
    'length-and-holes', // length and sparse arrays
    'add-and-remove', // push, pop, shift, unshift
    'slice-vs-splice', // slice vs splice
    'finding-items', // indexOf vs includes (NaN!) · ES2016
    'at-method', // at() and negative indexes · ES2022
    'flat-and-flatmap', // flat and flatMap · ES2019
    'array-like-and-iterables', // Array-likes vs iterables
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built.
  lessons: [
    {
      slug: 'creating-arrays',
      title: 'Creating arrays: literal, Array.from, Array.of',
      es: 'es2015',
    },
    { slug: 'length-and-holes', title: 'length and sparse arrays', es: 'es2015' },
    { slug: 'add-and-remove', title: 'push, pop, shift, unshift', es: 'es5' },
    { slug: 'slice-vs-splice', title: 'slice vs splice', es: 'es2023' },
    { slug: 'finding-items', title: 'indexOf vs includes (NaN!)', es: 'es2023' },
    { slug: 'at-method', title: 'at() and negative indexes', es: 'es2023' },
    { slug: 'flat-and-flatmap', title: 'flat and flatMap', es: 'es2019' },
    { slug: 'array-like-and-iterables', title: 'Array-likes vs iterables', es: 'es2015' },
  ],
  content: () => import('./lessons'),
};
