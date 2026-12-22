import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';

// Topic 13 · call, apply & bind: the heavy part of each finished lesson.
export default {
  call: {
    notes: () => import('./call/notes.md'),
    exercises: () => import('./call/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Function/call`,
  },
  apply: {
    notes: () => import('./apply/notes.md'),
    exercises: () => import('./apply/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Function/apply`,
  },
  bind: {
    notes: () => import('./bind/notes.md'),
    exercises: () => import('./bind/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Function/bind`,
  },
  'method-borrowing': {
    notes: () => import('./method-borrowing/notes.md'),
    exercises: () => import('./method-borrowing/exercises'),
    mdn: `${MDN}/Web/JavaScript/Guide/Indexed_collections#working_with_array-like_objects`,
  },
  'partial-application': {
    notes: () => import('./partial-application/notes.md'),
    exercises: () => import('./partial-application/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Function/bind#partially_applied_functions`,
  },
  'bind-polyfill': {
    notes: () => import('./bind-polyfill/notes.md'),
    exercises: () => import('./bind-polyfill/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Operators/new.target`,
  },
} satisfies TopicContent;
