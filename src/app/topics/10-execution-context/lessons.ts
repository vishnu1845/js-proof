import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';

// Topic 10 · Execution Context & Call Stack: the heavy part of each finished lesson.
export default {
  'what-is-execution-context': {
    notes: () => import('./what-is-execution-context/notes.md'),
    exercises: () => import('./what-is-execution-context/exercises'),
    mdn: `${MDN}/Glossary/Call_stack`,
  },
  'creation-vs-execution-phase': {
    notes: () => import('./creation-vs-execution-phase/notes.md'),
    exercises: () => import('./creation-vs-execution-phase/exercises'),
    mdn: `${MDN}/Glossary/Hoisting`,
  },
  'global-execution-context': {
    notes: () => import('./global-execution-context/notes.md'),
    exercises: () => import('./global-execution-context/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/globalThis`,
  },
  'function-execution-context': {
    notes: () => import('./function-execution-context/notes.md'),
    exercises: () => import('./function-execution-context/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Functions`,
  },
  'call-stack': {
    notes: () => import('./call-stack/notes.md'),
    exercises: () => import('./call-stack/exercises'),
    mdn: `${MDN}/Glossary/Call_stack`,
  },
  'stack-overflow': {
    notes: () => import('./stack-overflow/notes.md'),
    exercises: () => import('./stack-overflow/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Errors/Too_much_recursion`,
  },
  'lexical-environment': {
    notes: () => import('./lexical-environment/notes.md'),
    exercises: () => import('./lexical-environment/exercises'),
    mdn: `${MDN}/Web/JavaScript/Guide/Closures#lexical_scoping`,
  },
  'hoisting-explained': {
    notes: () => import('./hoisting-explained/notes.md'),
    exercises: () => import('./hoisting-explained/exercises'),
    mdn: `${MDN}/Glossary/Hoisting`,
  },
} satisfies TopicContent;
