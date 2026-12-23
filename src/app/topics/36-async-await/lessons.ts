import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';

// Topic 36 · async / await: the heavy part of each finished lesson.
export default {
  'async-functions': {
    notes: () => import('./async-functions/notes.md'),
    exercises: () => import('./async-functions/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Statements/async_function`,
  },
  await: {
    notes: () => import('./await/notes.md'),
    exercises: () => import('./await/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Operators/await`,
  },
  'error-handling-async': {
    notes: () => import('./error-handling-async/notes.md'),
    exercises: () => import('./error-handling-async/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Statements/try...catch`,
  },
  'sequential-vs-parallel': {
    notes: () => import('./sequential-vs-parallel/notes.md'),
    exercises: () => import('./sequential-vs-parallel/exercises'),
    mdn: `${MDN}/Learn_web_development/Extensions/Async_JS/Promises`,
  },
  'await-in-loops': {
    notes: () => import('./await-in-loops/notes.md'),
    exercises: () => import('./await-in-loops/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Statements/for...of`,
  },
  'top-level-await': {
    notes: () => import('./top-level-await/notes.md'),
    exercises: () => import('./top-level-await/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Operators/await#top_level_await`,
  },
  'async-iteration': {
    notes: () => import('./async-iteration/notes.md'),
    exercises: () => import('./async-iteration/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Statements/for-await...of`,
  },
  'array-from-async': {
    notes: () => import('./array-from-async/notes.md'),
    exercises: () => import('./array-from-async/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Array/fromAsync`,
  },
} satisfies TopicContent;
