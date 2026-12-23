import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';

// Topic 31 · Errors & Debugging: the heavy part of each finished lesson.
export default {
  'try-catch-finally': {
    notes: () => import('./try-catch-finally/notes.md'),
    exercises: () => import('./try-catch-finally/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Statements/try...catch`,
  },
  'optional-catch-binding': {
    notes: () => import('./optional-catch-binding/notes.md'),
    exercises: () => import('./optional-catch-binding/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Statements/try...catch#the_exception_identifier`,
  },
  'built-in-errors': {
    notes: () => import('./built-in-errors/notes.md'),
    exercises: () => import('./built-in-errors/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Error#error_types`,
  },
  throwing: {
    notes: () => import('./throwing/notes.md'),
    exercises: () => import('./throwing/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Statements/throw`,
  },
  'custom-errors': {
    notes: () => import('./custom-errors/notes.md'),
    exercises: () => import('./custom-errors/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Error#custom_error_types`,
  },
  'error-cause': {
    notes: () => import('./error-cause/notes.md'),
    exercises: () => import('./error-cause/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Error/cause`,
  },
  'aggregate-error': {
    notes: () => import('./aggregate-error/notes.md'),
    exercises: () => import('./aggregate-error/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/AggregateError`,
  },
  'error-is-error': {
    notes: () => import('./error-is-error/notes.md'),
    exercises: () => import('./error-is-error/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Error/isError`,
  },
  'stack-traces': {
    notes: () => import('./stack-traces/notes.md'),
    exercises: () => import('./stack-traces/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Error/stack`,
  },
  'console-power': {
    notes: () => import('./console-power/notes.md'),
    exercises: () => import('./console-power/exercises'),
    mdn: `${MDN}/Web/API/console`,
  },
  'devtools-debugging': {
    notes: () => import('./devtools-debugging/notes.md'),
    exercises: () => import('./devtools-debugging/exercises'),
    mdn: `${MDN}/Learn_web_development/Core/Scripting/Debugging_JavaScript`,
  },
} satisfies TopicContent;
