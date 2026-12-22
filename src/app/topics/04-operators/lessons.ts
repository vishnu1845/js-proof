import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';

// Topic 04 · Operators: the heavy part of each finished lesson.
export default {
  arithmetic: {
    notes: () => import('./arithmetic/notes.md'),
    exercises: () => import('./arithmetic/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Operators/Exponentiation`,
  },
  'assignment-and-increment': {
    notes: () => import('./assignment-and-increment/notes.md'),
    exercises: () => import('./assignment-and-increment/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Operators/Increment`,
  },
  'comparison-operators': {
    notes: () => import('./comparison-operators/notes.md'),
    exercises: () => import('./comparison-operators/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Operators/Greater_than`,
  },
  'logical-operators': {
    notes: () => import('./logical-operators/notes.md'),
    exercises: () => import('./logical-operators/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Operators/Logical_OR`,
  },
  'nullish-coalescing': {
    notes: () => import('./nullish-coalescing/notes.md'),
    exercises: () => import('./nullish-coalescing/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Operators/Nullish_coalescing`,
  },
  'logical-assignment': {
    notes: () => import('./logical-assignment/notes.md'),
    exercises: () => import('./logical-assignment/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Operators/Nullish_coalescing_assignment`,
  },
  'ternary-and-comma': {
    notes: () => import('./ternary-and-comma/notes.md'),
    exercises: () => import('./ternary-and-comma/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Operators/Conditional_operator`,
  },
  'bitwise-basics': {
    notes: () => import('./bitwise-basics/notes.md'),
    exercises: () => import('./bitwise-basics/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Operators/Bitwise_AND`,
  },
  precedence: {
    notes: () => import('./precedence/notes.md'),
    exercises: () => import('./precedence/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Operators/Operator_precedence`,
  },
} satisfies TopicContent;
