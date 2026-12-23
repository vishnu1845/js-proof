import { Topic } from '@core/models/topic.model';

export const iteratorsAndGeneratorsTopic: Topic = {
  id: 26,
  slug: 'iterators-and-generators',
  title: 'Iterators & Generators',
  part: 'data',
  level: 'advanced',
  outline: [
    'iteration-protocols', // The iterable & iterator protocols · ES2015
    'custom-iterables', // Making your own iterable
    'generators', // Generator functions & yield · ES2015
    'infinite-sequences', // Lazy & infinite sequences
    'generator-two-way', // next(value), return and throw
    'yield-delegation', // yield* delegation
    'iterator-helpers', // Iterator helpers: map, filter, take, drop · ES2025
    'iterator-concat', // Iterator.concat · ES2026
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built.
  lessons: [
    { slug: 'iteration-protocols', title: 'The iterable and iterator protocols', es: 'es2015' },
    { slug: 'custom-iterables', title: 'Making your own iterable', es: 'es2015' },
    { slug: 'generators', title: 'Generator functions and yield', es: 'es2015' },
    { slug: 'infinite-sequences', title: 'Lazy and infinite sequences' },
    { slug: 'generator-two-way', title: 'next(value), return and throw' },
    { slug: 'yield-delegation', title: 'yield* delegation', es: 'es2015' },
    { slug: 'iterator-helpers', title: 'Iterator helpers', es: 'es2025' },
    { slug: 'iterator-concat', title: 'Iterator.concat', es: 'es2026' },
  ],
  content: () => import('./lessons'),
};
