import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';

// Topic 06 · Control Flow & Loops: the heavy part of each finished lesson.
export default {
  'if-else': {
    notes: () => import('./if-else/notes.md'),
    exercises: () => import('./if-else/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Statements/if...else`,
  },
  switch: {
    notes: () => import('./switch/notes.md'),
    exercises: () => import('./switch/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Statements/switch`,
  },
  'for-while-do': {
    notes: () => import('./for-while-do/notes.md'),
    exercises: () => import('./for-while-do/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Statements/for`,
  },
  'break-continue-labels': {
    notes: () => import('./break-continue-labels/notes.md'),
    exercises: () => import('./break-continue-labels/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Statements/label`,
  },
  'for-in-vs-for-of': {
    notes: () => import('./for-in-vs-for-of/notes.md'),
    exercises: () => import('./for-in-vs-for-of/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Statements/for...of`,
  },
  'guard-clauses': {
    notes: () => import('./guard-clauses/notes.md'),
    exercises: () => import('./guard-clauses/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Statements/return`,
  },
  'loop-choice': {
    notes: () => import('./loop-choice/notes.md'),
    exercises: () => import('./loop-choice/exercises'),
    mdn: `${MDN}/Web/JavaScript/Guide/Loops_and_iteration`,
  },
} satisfies TopicContent;
