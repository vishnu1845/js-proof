import { Topic } from '@core/models/topic.model';

export const coercionAndEqualityTopic: Topic = {
  id: 5,
  slug: 'coercion-and-equality',
  title: 'Type Coercion & Equality',
  part: 'start',
  level: 'core',
  hero: true,
  outline: [
    'what-is-coercion',         // Implicit vs explicit conversion
    'to-string-number-boolean', // ToString, ToNumber, ToBoolean
    'truthy-and-falsy',         // The 8 falsy values
    'to-primitive',             // Objects to primitives: valueOf, toString, Symbol.toPrimitive · ES2015
    'plus-operator',            // The + operator: strings win
    'loose-equality',           // == step by step
    'strict-equality',          // === and why we default to it
    'object-is',                // Object.is, NaN and -0 · ES2015
    'coercion-puzzles',         // [] + {}, [] == ![] and other classics
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built,
  // and `content: () => import('./lessons')` with the first one.
  lessons: [],
};
