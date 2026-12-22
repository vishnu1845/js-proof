import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';
const REF = `${MDN}/Web/JavaScript/Reference`;
const DESTRUCTURING = `${REF}/Operators/Destructuring`;

// Topic 18 · Destructuring, Spread & Rest: the heavy part of each finished lesson.
export default {
  'array-destructuring': {
    notes: () => import('./array-destructuring/notes.md'),
    exercises: () => import('./array-destructuring/exercises'),
    mdn: `${DESTRUCTURING}#array_destructuring`,
  },
  'object-destructuring': {
    notes: () => import('./object-destructuring/notes.md'),
    exercises: () => import('./object-destructuring/exercises'),
    mdn: `${DESTRUCTURING}#object_destructuring`,
  },
  'nested-destructuring': {
    notes: () => import('./nested-destructuring/notes.md'),
    exercises: () => import('./nested-destructuring/exercises'),
    mdn: DESTRUCTURING,
  },
  'destructuring-parameters': {
    notes: () => import('./destructuring-parameters/notes.md'),
    exercises: () => import('./destructuring-parameters/exercises'),
    mdn: `${REF}/Functions/Default_parameters`,
  },
  spread: {
    notes: () => import('./spread/notes.md'),
    exercises: () => import('./spread/exercises'),
    mdn: `${REF}/Operators/Spread_syntax`,
  },
  'rest-in-destructuring': {
    notes: () => import('./rest-in-destructuring/notes.md'),
    exercises: () => import('./rest-in-destructuring/exercises'),
    mdn: `${DESTRUCTURING}#rest_property`,
  },
  'swap-and-tricks': {
    notes: () => import('./swap-and-tricks/notes.md'),
    exercises: () => import('./swap-and-tricks/exercises'),
    mdn: `${DESTRUCTURING}#swapping_variables`,
  },
} satisfies TopicContent;
