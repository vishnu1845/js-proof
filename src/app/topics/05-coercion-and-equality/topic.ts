import { Topic } from '@core/models/topic.model';

export const coercionAndEqualityTopic: Topic = {
  id: 5,
  slug: 'coercion-and-equality',
  title: 'Type Coercion & Equality',
  part: 'start',
  level: 'core',
  hero: true,
  outline: [
    'what-is-coercion', // Implicit vs explicit conversion
    'to-string-number-boolean', // ToString, ToNumber, ToBoolean
    'truthy-and-falsy', // The 8 falsy values
    'to-primitive', // Objects to primitives: valueOf, toString, Symbol.toPrimitive · ES2015
    'plus-operator', // The + operator: strings win
    'loose-equality', // == step by step
    'strict-equality', // === and why we default to it
    'object-is', // Object.is, NaN and -0 · ES2015
    'coercion-puzzles', // [] + {}, [] == ![] and other classics
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built.
  lessons: [
    { slug: 'what-is-coercion', title: 'Implicit vs explicit conversion', es: 'es2015' },
    { slug: 'to-string-number-boolean', title: 'ToString, ToNumber, ToBoolean', es: 'es2015' },
    { slug: 'truthy-and-falsy', title: 'The 8 falsy values', es: 'es2020' },
    {
      slug: 'to-primitive',
      title: 'Objects to primitives: valueOf, toString, Symbol.toPrimitive',
      es: 'es2015',
    },
    { slug: 'plus-operator', title: 'The + operator: strings win', es: 'es2015' },
    { slug: 'loose-equality', title: '== step by step', es: 'es2015' },
    { slug: 'strict-equality', title: '=== and why we default to it', es: 'es2015' },
    { slug: 'object-is', title: 'Object.is, NaN and -0', es: 'es2015' },
    { slug: 'coercion-puzzles', title: '[] + {}, [] == ![] and other classics', es: 'es2015' },
  ],
  content: () => import('./lessons'),
};
