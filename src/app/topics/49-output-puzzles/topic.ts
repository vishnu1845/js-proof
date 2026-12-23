import { Topic } from '@core/models/topic.model';

export const outputPuzzlesTopic: Topic = {
  id: 49,
  slug: 'output-puzzles',
  title: 'Output Puzzles',
  part: 'interview',
  level: 'advanced',
  outline: [
    'hoisting-puzzles', // Hoisting & TDZ puzzles
    'closure-puzzles', // Closure & loop puzzles
    'this-puzzles', // this puzzles
    'async-ordering-puzzles', // Event loop ordering puzzles
    'coercion-puzzles', // Coercion puzzles
    'object-and-array-puzzles', // Object & array puzzles
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built.
  lessons: [
    { slug: 'hoisting-puzzles', title: 'Hoisting and TDZ puzzles' },
    { slug: 'closure-puzzles', title: 'Closure and loop puzzles' },
    { slug: 'this-puzzles', title: 'this puzzles' },
    { slug: 'async-ordering-puzzles', title: 'Event loop ordering puzzles' },
    { slug: 'coercion-puzzles', title: 'Coercion puzzles' },
    { slug: 'object-and-array-puzzles', title: 'Object and array puzzles' },
  ],
  content: () => import('./lessons'),
};
