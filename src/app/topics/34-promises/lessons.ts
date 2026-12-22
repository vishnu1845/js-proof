import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';

// Topic 34 · Promises: the heavy part of each finished lesson.
export default {
  'why-promises': {
    notes: () => import('./why-promises/notes.md'),
    exercises: () => import('./why-promises/exercises'),
    mdn: `${MDN}/Web/JavaScript/Guide/Using_promises`,
  },
  'promise-states': {
    notes: () => import('./promise-states/notes.md'),
    exercises: () => import('./promise-states/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Promise#description`,
  },
  'creating-promises': {
    notes: () => import('./creating-promises/notes.md'),
    exercises: () => import('./creating-promises/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Promise/Promise`,
  },
  'then-catch-finally': {
    notes: () => import('./then-catch-finally/notes.md'),
    exercises: () => import('./then-catch-finally/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Promise/finally`,
  },
  chaining: {
    notes: () => import('./chaining/notes.md'),
    exercises: () => import('./chaining/exercises'),
    mdn: `${MDN}/Web/JavaScript/Guide/Using_promises#chaining`,
  },
  'error-propagation': {
    notes: () => import('./error-propagation/notes.md'),
    exercises: () => import('./error-propagation/exercises'),
    mdn: `${MDN}/Web/JavaScript/Guide/Using_promises#error_handling`,
  },
  'unhandled-rejections': {
    notes: () => import('./unhandled-rejections/notes.md'),
    exercises: () => import('./unhandled-rejections/exercises'),
    mdn: `${MDN}/Web/API/Window/unhandledrejection_event`,
  },
  promisify: {
    notes: () => import('./promisify/notes.md'),
    exercises: () => import('./promisify/exercises'),
    mdn: `${MDN}/Web/JavaScript/Guide/Using_promises#creating_a_promise_around_an_old_callback_api`,
  },
  'with-resolvers': {
    notes: () => import('./with-resolvers/notes.md'),
    exercises: () => import('./with-resolvers/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Promise/withResolvers`,
  },
  'promise-try': {
    notes: () => import('./promise-try/notes.md'),
    exercises: () => import('./promise-try/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Promise/try`,
  },
} satisfies TopicContent;
