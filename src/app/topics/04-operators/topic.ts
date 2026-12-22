import { Topic } from '@core/models/topic.model';

export const operatorsTopic: Topic = {
  id: 4,
  slug: 'operators',
  title: 'Operators',
  part: 'start',
  level: 'basic',
  outline: [
    'arithmetic', // Arithmetic, % and ** (exponent) · ES2016
    'assignment-and-increment', // Assignment, ++ and --
    'comparison-operators', // Comparison operators
    'logical-operators', // &&, || and ! return values, not booleans
    'nullish-coalescing', // ?? vs || · ES2020
    'logical-assignment', // ||=, &&= and ??= · ES2021
    'ternary-and-comma', // Ternary and comma operators
    'bitwise-basics', // Bitwise operators (just enough)
    'precedence', // Precedence & associativity
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built.
  lessons: [
    { slug: 'arithmetic', title: 'Arithmetic, % and ** (exponent)', es: 'es2016' },
    { slug: 'assignment-and-increment', title: 'Assignment, ++ and --', es: 'es2016' },
    { slug: 'comparison-operators', title: 'Comparison operators', es: 'es2015' },
    { slug: 'logical-operators', title: '&&, || and ! return values, not booleans', es: 'es2015' },
    { slug: 'nullish-coalescing', title: '?? vs ||', es: 'es2020' },
    { slug: 'logical-assignment', title: '||=, &&= and ??=', es: 'es2021' },
    { slug: 'ternary-and-comma', title: 'Ternary and comma operators', es: 'es2015' },
    { slug: 'bitwise-basics', title: 'Bitwise operators (just enough)', es: 'es2016' },
    { slug: 'precedence', title: 'Precedence & associativity', es: 'es2020' },
  ],
  content: () => import('./lessons'),
};
