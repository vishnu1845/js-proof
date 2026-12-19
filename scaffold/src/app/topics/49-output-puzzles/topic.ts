import { Topic } from '@core/models/topic.model';

export const outputPuzzlesTopic: Topic = {
  id: 49,
  slug: 'output-puzzles',
  title: 'Output Puzzles',
  part: 'interview',
  level: 'advanced',
  outline: [
    'hoisting-puzzles',         // Hoisting & TDZ puzzles
    'closure-puzzles',          // Closure & loop puzzles
    'this-puzzles',             // this puzzles
    'async-ordering-puzzles',   // Event loop ordering puzzles
    'coercion-puzzles',         // Coercion puzzles
    'object-and-array-puzzles', // Object & array puzzles
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built,
  // and `content: () => import('./lessons')` with the first one.
  lessons: [],
};
