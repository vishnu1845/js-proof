import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';

// Topic 03 · Variables & Scope: the heavy part of each finished lesson.
export default {
  'let-const-var': {
    notes: () => import('./let-const-var/notes.md'),
    exercises: () => import('./let-const-var/exercises'),
    mdn: `${MDN}/Web/JavaScript/Guide/Grammar_and_types#declarations`,
  },
  'const-is-not-immutable': {
    notes: () => import('./const-is-not-immutable/notes.md'),
    exercises: () => import('./const-is-not-immutable/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Statements/const`,
  },
  'block-function-global-scope': {
    notes: () => import('./block-function-global-scope/notes.md'),
    exercises: () => import('./block-function-global-scope/exercises'),
    mdn: `${MDN}/Glossary/Scope`,
  },
  'global-object': {
    notes: () => import('./global-object/notes.md'),
    exercises: () => import('./global-object/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/globalThis`,
  },
  shadowing: {
    notes: () => import('./shadowing/notes.md'),
    exercises: () => import('./shadowing/exercises'),
    mdn: `${MDN}/Glossary/Scope`,
  },
  hoisting: {
    notes: () => import('./hoisting/notes.md'),
    exercises: () => import('./hoisting/exercises'),
    mdn: `${MDN}/Glossary/Hoisting`,
  },
  'temporal-dead-zone': {
    notes: () => import('./temporal-dead-zone/notes.md'),
    exercises: () => import('./temporal-dead-zone/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Statements/let#temporal_dead_zone_tdz`,
  },
  'naming-and-style': {
    notes: () => import('./naming-and-style/notes.md'),
    exercises: () => import('./naming-and-style/exercises'),
    mdn: `${MDN}/Web/JavaScript/Guide/Grammar_and_types#variables`,
  },
} satisfies TopicContent;
