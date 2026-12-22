import { Topic } from '@core/models/topic.model';

export const recursionTopic: Topic = {
  id: 15,
  slug: 'recursion',
  title: 'Recursion',
  part: 'functions',
  level: 'core',
  outline: [
    'base-and-recursive-case', // Base case & recursive case
    'recursion-and-the-stack', // Recursion and the call stack
    'recursion-vs-iteration', // Recursion vs loops
    'recursive-data', // Walking trees and nested data
    'tail-calls', // Tail calls (and why engines skip them)
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built.
  lessons: [
    { slug: 'base-and-recursive-case', title: 'Base case & recursive case', es: 'es2015' },
    { slug: 'recursion-and-the-stack', title: 'Recursion and the call stack', es: 'es2015' },
    { slug: 'recursion-vs-iteration', title: 'Recursion vs loops', es: 'es2021' },
    { slug: 'recursive-data', title: 'Walking trees and nested data', es: 'es2019' },
    { slug: 'tail-calls', title: 'Tail calls (and why engines skip them)', es: 'es2021' },
  ],
  content: () => import('./lessons'),
};
