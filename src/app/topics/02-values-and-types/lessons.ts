import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';

// Topic 02 · Values & Types: the heavy part of each finished lesson.
export default {
  'dynamic-typing': {
    notes: () => import('./dynamic-typing/notes.md'),
    exercises: () => import('./dynamic-typing/exercises'),
    mdn: `${MDN}/Web/JavaScript/Guide/Data_structures#dynamic_and_weak_typing`,
  },
  'seven-primitives': {
    notes: () => import('./seven-primitives/notes.md'),
    exercises: () => import('./seven-primitives/exercises'),
    mdn: `${MDN}/Glossary/Primitive`,
  },
  'primitives-vs-objects': {
    notes: () => import('./primitives-vs-objects/notes.md'),
    exercises: () => import('./primitives-vs-objects/exercises'),
    mdn: `${MDN}/Web/JavaScript/Guide/Data_structures`,
  },
  typeof: {
    notes: () => import('./typeof/notes.md'),
    exercises: () => import('./typeof/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Operators/typeof`,
  },
  'null-vs-undefined': {
    notes: () => import('./null-vs-undefined/notes.md'),
    exercises: () => import('./null-vs-undefined/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Operators/null`,
  },
  'wrapper-objects': {
    notes: () => import('./wrapper-objects/notes.md'),
    exercises: () => import('./wrapper-objects/exercises'),
    mdn: `${MDN}/Glossary/Primitive#primitive_wrapper_objects_in_javascript`,
  },
  'symbol-basics': {
    notes: () => import('./symbol-basics/notes.md'),
    exercises: () => import('./symbol-basics/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Symbol`,
  },
  'bigint-basics': {
    notes: () => import('./bigint-basics/notes.md'),
    exercises: () => import('./bigint-basics/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/BigInt`,
  },
} satisfies TopicContent;
