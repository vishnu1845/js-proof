import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';

// Topic 15 · Recursion: the heavy part of each finished lesson.
export default {
  'base-and-recursive-case': {
    notes: () => import('./base-and-recursive-case/notes.md'),
    exercises: () => import('./base-and-recursive-case/exercises'),
    mdn: `${MDN}/Glossary/Recursion`,
  },
  'recursion-and-the-stack': {
    notes: () => import('./recursion-and-the-stack/notes.md'),
    exercises: () => import('./recursion-and-the-stack/exercises'),
    mdn: `${MDN}/Glossary/Call_stack`,
  },
  'recursion-vs-iteration': {
    notes: () => import('./recursion-vs-iteration/notes.md'),
    exercises: () => import('./recursion-vs-iteration/exercises'),
    mdn: `${MDN}/Web/JavaScript/Guide/Functions#recursion`,
  },
  'recursive-data': {
    notes: () => import('./recursive-data/notes.md'),
    exercises: () => import('./recursive-data/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Array/flat`,
  },
  'tail-calls': {
    notes: () => import('./tail-calls/notes.md'),
    exercises: () => import('./tail-calls/exercises'),
    mdn: `${MDN}/Glossary/Recursion`,
  },
} satisfies TopicContent;
