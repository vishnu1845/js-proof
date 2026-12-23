import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';

// Topic 50 · Polyfills: the heavy part of each finished lesson.
export default {
  'array-polyfills': {
    notes: () => import('./array-polyfills/notes.md'),
    exercises: () => import('./array-polyfills/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Array/flat`,
  },
  'function-polyfills': {
    notes: () => import('./function-polyfills/notes.md'),
    exercises: () => import('./function-polyfills/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Function/apply`,
  },
  'object-polyfills': {
    notes: () => import('./object-polyfills/notes.md'),
    exercises: () => import('./object-polyfills/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Object/create`,
  },
  'promise-polyfills': {
    notes: () => import('./promise-polyfills/notes.md'),
    exercises: () => import('./promise-polyfills/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Promise`,
  },
  'timing-utilities': {
    notes: () => import('./timing-utilities/notes.md'),
    exercises: () => import('./timing-utilities/exercises'),
    mdn: 'https://lodash.com/docs/#debounce',
  },
  'deep-utilities': {
    notes: () => import('./deep-utilities/notes.md'),
    exercises: () => import('./deep-utilities/exercises'),
    mdn: `${MDN}/Web/API/Window/structuredClone`,
  },
} satisfies TopicContent;
