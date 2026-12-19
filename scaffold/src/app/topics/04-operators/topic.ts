import { Topic } from '@core/models/topic.model';

export const operatorsTopic: Topic = {
  id: 4,
  slug: 'operators',
  title: 'Operators',
  part: 'start',
  level: 'basic',
  outline: [
    'arithmetic',               // Arithmetic, % and ** (exponent) · ES2016
    'assignment-and-increment', // Assignment, ++ and --
    'comparison-operators',     // Comparison operators
    'logical-operators',        // &&, || and ! return values, not booleans
    'nullish-coalescing',       // ?? vs || · ES2020
    'logical-assignment',       // ||=, &&= and ??= · ES2021
    'ternary-and-comma',        // Ternary and comma operators
    'bitwise-basics',           // Bitwise operators (just enough)
    'precedence',               // Precedence & associativity
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built,
  // and `content: () => import('./lessons')` with the first one.
  lessons: [],
};
