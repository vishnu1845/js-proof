import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';

// Topic 05 · Type Coercion & Equality: the heavy part of each finished lesson.
export default {
  'what-is-coercion': {
    notes: () => import('./what-is-coercion/notes.md'),
    exercises: () => import('./what-is-coercion/exercises'),
    mdn: `${MDN}/Glossary/Type_coercion`,
  },
  'to-string-number-boolean': {
    notes: () => import('./to-string-number-boolean/notes.md'),
    exercises: () => import('./to-string-number-boolean/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Number#number_coercion`,
  },
  'truthy-and-falsy': {
    notes: () => import('./truthy-and-falsy/notes.md'),
    exercises: () => import('./truthy-and-falsy/exercises'),
    mdn: `${MDN}/Glossary/Falsy`,
  },
  'to-primitive': {
    notes: () => import('./to-primitive/notes.md'),
    exercises: () => import('./to-primitive/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Symbol/toPrimitive`,
  },
  'plus-operator': {
    notes: () => import('./plus-operator/notes.md'),
    exercises: () => import('./plus-operator/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Operators/Addition`,
  },
  'loose-equality': {
    notes: () => import('./loose-equality/notes.md'),
    exercises: () => import('./loose-equality/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Operators/Equality`,
  },
  'strict-equality': {
    notes: () => import('./strict-equality/notes.md'),
    exercises: () => import('./strict-equality/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Operators/Strict_equality`,
  },
  'object-is': {
    notes: () => import('./object-is/notes.md'),
    exercises: () => import('./object-is/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Object/is`,
  },
  'coercion-puzzles': {
    notes: () => import('./coercion-puzzles/notes.md'),
    exercises: () => import('./coercion-puzzles/exercises'),
    mdn: `${MDN}/Web/JavaScript/Guide/Equality_comparisons_and_sameness`,
  },
} satisfies TopicContent;
