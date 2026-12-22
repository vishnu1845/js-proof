import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';

// Topic 07 · Numbers & Math: the heavy part of each finished lesson.
export default {
  'ieee-754': {
    notes: () => import('./ieee-754/notes.md'),
    exercises: () => import('./ieee-754/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Number#number_encoding`,
  },
  'point-one-plus-point-two': {
    notes: () => import('./point-one-plus-point-two/notes.md'),
    exercises: () => import('./point-one-plus-point-two/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Number/EPSILON`,
  },
  'safe-integers': {
    notes: () => import('./safe-integers/notes.md'),
    exercises: () => import('./safe-integers/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Number/MAX_SAFE_INTEGER`,
  },
  'nan-and-infinity': {
    notes: () => import('./nan-and-infinity/notes.md'),
    exercises: () => import('./nan-and-infinity/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Number/isNaN`,
  },
  'parsing-numbers': {
    notes: () => import('./parsing-numbers/notes.md'),
    exercises: () => import('./parsing-numbers/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/parseInt`,
  },
  'rounding-and-formatting': {
    notes: () => import('./rounding-and-formatting/notes.md'),
    exercises: () => import('./rounding-and-formatting/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat`,
  },
  'numeric-separators': {
    notes: () => import('./numeric-separators/notes.md'),
    exercises: () => import('./numeric-separators/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Lexical_grammar#numeric_separators`,
  },
  'bigint-in-depth': {
    notes: () => import('./bigint-in-depth/notes.md'),
    exercises: () => import('./bigint-in-depth/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/BigInt`,
  },
  'math-sum-precise': {
    notes: () => import('./math-sum-precise/notes.md'),
    exercises: () => import('./math-sum-precise/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Math/sumPrecise`,
  },
} satisfies TopicContent;
