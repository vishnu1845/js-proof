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
    'recursion-vs-iteration',  // Recursion vs loops
    'recursive-data',          // Walking trees and nested data
    'tail-calls',              // Tail calls (and why engines skip them)
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built,
  // and `content: () => import('./lessons')` with the first one.
  lessons: [],
};
