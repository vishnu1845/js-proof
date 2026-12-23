import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';

// Topic 49 · Output Puzzles: the heavy part of each finished lesson.
export default {
  'hoisting-puzzles': {
    notes: () => import('./hoisting-puzzles/notes.md'),
    exercises: () => import('./hoisting-puzzles/exercises'),
    mdn: `${MDN}/Web/JavaScript/Guide/Grammar_and_types#variable_hoisting`,
  },
  'closure-puzzles': {
    notes: () => import('./closure-puzzles/notes.md'),
    exercises: () => import('./closure-puzzles/exercises'),
    mdn: `${MDN}/Web/JavaScript/Guide/Closures`,
  },
  'this-puzzles': {
    notes: () => import('./this-puzzles/notes.md'),
    exercises: () => import('./this-puzzles/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Operators/this`,
  },
  'async-ordering-puzzles': {
    notes: () => import('./async-ordering-puzzles/notes.md'),
    exercises: () => import('./async-ordering-puzzles/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Execution_model#job_queue_and_event_loop`,
  },
  'coercion-puzzles': {
    notes: () => import('./coercion-puzzles/notes.md'),
    exercises: () => import('./coercion-puzzles/exercises'),
    mdn: `${MDN}/Web/JavaScript/Guide/Data_structures#type_coercion`,
  },
  'object-and-array-puzzles': {
    notes: () => import('./object-and-array-puzzles/notes.md'),
    exercises: () => import('./object-and-array-puzzles/exercises'),
    mdn: `${MDN}/Web/JavaScript/Guide/Working_with_objects`,
  },
} satisfies TopicContent;
