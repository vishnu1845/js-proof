import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';

// Topic 14 · Higher-Order Functions & Functional Patterns: the heavy part of each finished lesson.
export default {
  'higher-order-functions': {
    notes: () => import('./higher-order-functions/notes.md'),
    exercises: () => import('./higher-order-functions/exercises'),
    mdn: `${MDN}/Glossary/First-class_Function`,
  },
  'pure-functions': {
    notes: () => import('./pure-functions/notes.md'),
    exercises: () => import('./pure-functions/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Array/toSorted`,
  },
  immutability: {
    notes: () => import('./immutability/notes.md'),
    exercises: () => import('./immutability/exercises'),
    mdn: `${MDN}/Web/API/Window/structuredClone`,
  },
  currying: {
    notes: () => import('./currying/notes.md'),
    exercises: () => import('./currying/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Functions/Arrow_functions`,
  },
  'compose-and-pipe': {
    notes: () => import('./compose-and-pipe/notes.md'),
    exercises: () => import('./compose-and-pipe/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Array/reduceRight`,
  },
  memoization: {
    notes: () => import('./memoization/notes.md'),
    exercises: () => import('./memoization/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Map`,
  },
  'declarative-vs-imperative': {
    notes: () => import('./declarative-vs-imperative/notes.md'),
    exercises: () => import('./declarative-vs-imperative/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Object/groupBy`,
  },
} satisfies TopicContent;
