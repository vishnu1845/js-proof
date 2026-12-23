import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';

// Topic 46 · Performance: the heavy part of each finished lesson.
export default {
  measuring: {
    notes: () => import('./measuring/notes.md'),
    exercises: () => import('./measuring/exercises'),
    mdn: `${MDN}/Web/API/Performance/now`,
  },
  'big-o-for-js': {
    notes: () => import('./big-o-for-js/notes.md'),
    exercises: () => import('./big-o-for-js/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Set`,
  },
  'hidden-classes': {
    notes: () => import('./hidden-classes/notes.md'),
    exercises: () => import('./hidden-classes/exercises'),
    mdn: 'https://mathiasbynens.be/notes/shapes-ics',
  },
  'avoiding-work': {
    notes: () => import('./avoiding-work/notes.md'),
    exercises: () => import('./avoiding-work/exercises'),
    mdn: `${MDN}/Web/API/Window/requestAnimationFrame`,
  },
  'lazy-loading-code': {
    notes: () => import('./lazy-loading-code/notes.md'),
    exercises: () => import('./lazy-loading-code/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Operators/import`,
  },
  'offloading-work': {
    notes: () => import('./offloading-work/notes.md'),
    exercises: () => import('./offloading-work/exercises'),
    mdn: `${MDN}/Web/API/Scheduler/yield`,
  },
} satisfies TopicContent;
