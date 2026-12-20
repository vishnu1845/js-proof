import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';

// Topic 01 · How JavaScript Runs: the heavy part of each finished lesson.
export default {
  'what-is-javascript': {
    notes: () => import('./what-is-javascript/notes.md'),
    exercises: () => import('./what-is-javascript/exercises'),
    mdn: `${MDN}/Web/JavaScript/Guide/Introduction`,
  },
  'engines-and-runtimes': {
    notes: () => import('./engines-and-runtimes/notes.md'),
    exercises: () => import('./engines-and-runtimes/exercises'),
    mdn: `${MDN}/Web/JavaScript/JavaScript_technologies_overview`,
  },
  'ecmascript-and-tc39': {
    notes: () => import('./ecmascript-and-tc39/notes.md'),
    exercises: () => import('./ecmascript-and-tc39/exercises'),
    mdn: `${MDN}/Web/JavaScript/JavaScript_technologies_overview`,
  },
  'es-versions': {
    notes: () => import('./es-versions/notes.md'),
    exercises: () => import('./es-versions/exercises'),
    mdn: `${MDN}/Web/JavaScript/JavaScript_technologies_overview`,
  },
  'running-code': {
    notes: () => import('./running-code/notes.md'),
    exercises: () => import('./running-code/exercises'),
    mdn: `${MDN}/Web/API/console`,
  },
  'script-vs-module': {
    notes: () => import('./script-vs-module/notes.md'),
    exercises: () => import('./script-vs-module/exercises'),
    mdn: `${MDN}/Web/JavaScript/Guide/Modules`,
  },
  'strict-mode': {
    notes: () => import('./strict-mode/notes.md'),
    exercises: () => import('./strict-mode/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Strict_mode`,
  },
  'baseline-and-support': {
    notes: () => import('./baseline-and-support/notes.md'),
    exercises: () => import('./baseline-and-support/exercises'),
    mdn: `${MDN}/Glossary/Baseline/Compatibility`,
  },
} satisfies TopicContent;
