import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';

// Topic 35 · Promise Combinators: the heavy part of each finished lesson.
export default {
  'promise-all': {
    notes: () => import('./promise-all/notes.md'),
    exercises: () => import('./promise-all/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Promise/all`,
  },
  'promise-all-settled': {
    notes: () => import('./promise-all-settled/notes.md'),
    exercises: () => import('./promise-all-settled/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Promise/allSettled`,
  },
  'promise-any': {
    notes: () => import('./promise-any/notes.md'),
    exercises: () => import('./promise-any/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Promise/any`,
  },
  'promise-race': {
    notes: () => import('./promise-race/notes.md'),
    exercises: () => import('./promise-race/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Promise/race`,
  },
  'choosing-a-combinator': {
    notes: () => import('./choosing-a-combinator/notes.md'),
    exercises: () => import('./choosing-a-combinator/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Promise#promise_concurrency`,
  },
  'concurrency-limit': {
    notes: () => import('./concurrency-limit/notes.md'),
    exercises: () => import('./concurrency-limit/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Promise/all`,
  },
} satisfies TopicContent;
