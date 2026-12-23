import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';

// Topic 28 · Dates, Intl & Temporal: the heavy part of each finished lesson.
export default {
  'date-basics': {
    notes: () => import('./date-basics/notes.md'),
    exercises: () => import('./date-basics/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Date`,
  },
  'date-pitfalls': {
    notes: () => import('./date-pitfalls/notes.md'),
    exercises: () => import('./date-pitfalls/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Date/Date`,
  },
  'time-zones': {
    notes: () => import('./time-zones/notes.md'),
    exercises: () => import('./time-zones/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Date/getTimezoneOffset`,
  },
  'date-math': {
    notes: () => import('./date-math/notes.md'),
    exercises: () => import('./date-math/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Date/setDate`,
  },
  'intl-date-time-format': {
    notes: () => import('./intl-date-time-format/notes.md'),
    exercises: () => import('./intl-date-time-format/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat`,
  },
  'temporal-intro': {
    notes: () => import('./temporal-intro/notes.md'),
    exercises: () => import('./temporal-intro/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Temporal`,
  },
  'temporal-types': {
    notes: () => import('./temporal-types/notes.md'),
    exercises: () => import('./temporal-types/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Temporal#classes`,
  },
} satisfies TopicContent;
