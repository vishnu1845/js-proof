import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';

// Topic 51 · Problem-Solving Patterns: the heavy part of each finished lesson.
export default {
  'solve-in-five-steps': {
    notes: () => import('./solve-in-five-steps/notes.md'),
    exercises: () => import('./solve-in-five-steps/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Array/reduce`,
  },
  'big-o': {
    notes: () => import('./big-o/notes.md'),
    exercises: () => import('./big-o/exercises'),
    mdn: 'https://www.bigocheatsheet.com/',
  },
  'counting-with-a-map': {
    notes: () => import('./counting-with-a-map/notes.md'),
    exercises: () => import('./counting-with-a-map/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Map`,
  },
  'two-pointers': {
    notes: () => import('./two-pointers/notes.md'),
    exercises: () => import('./two-pointers/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Statements/while`,
  },
  'sliding-window': {
    notes: () => import('./sliding-window/notes.md'),
    exercises: () => import('./sliding-window/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Math/max`,
  },
  'stack-and-binary-search': {
    notes: () => import('./stack-and-binary-search/notes.md'),
    exercises: () => import('./stack-and-binary-search/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Array/pop`,
  },
  'recursion-to-dp': {
    notes: () => import('./recursion-to-dp/notes.md'),
    exercises: () => import('./recursion-to-dp/exercises'),
    mdn: 'https://en.wikipedia.org/wiki/Dynamic_programming',
  },
} satisfies TopicContent;
