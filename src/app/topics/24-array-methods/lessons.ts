import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';
const OBJECTS = `${MDN}/Web/JavaScript/Reference/Global_Objects`;
const ARRAY = `${OBJECTS}/Array`;

// Topic 24 · Array Methods: the heavy part of each finished lesson.
export default {
  'for-each': {
    notes: () => import('./for-each/notes.md'),
    exercises: () => import('./for-each/exercises'),
    mdn: `${ARRAY}/forEach`,
  },
  map: {
    notes: () => import('./map/notes.md'),
    exercises: () => import('./map/exercises'),
    mdn: `${ARRAY}/map`,
  },
  filter: {
    notes: () => import('./filter/notes.md'),
    exercises: () => import('./filter/exercises'),
    mdn: `${ARRAY}/filter`,
  },
  reduce: {
    notes: () => import('./reduce/notes.md'),
    exercises: () => import('./reduce/exercises'),
    mdn: `${ARRAY}/reduce`,
  },
  'find-and-find-last': {
    notes: () => import('./find-and-find-last/notes.md'),
    exercises: () => import('./find-and-find-last/exercises'),
    mdn: `${ARRAY}/findLast`,
  },
  'some-and-every': {
    notes: () => import('./some-and-every/notes.md'),
    exercises: () => import('./some-and-every/exercises'),
    mdn: `${ARRAY}/every`,
  },
  sort: {
    notes: () => import('./sort/notes.md'),
    exercises: () => import('./sort/exercises'),
    mdn: `${ARRAY}/sort`,
  },
  'copying-methods': {
    notes: () => import('./copying-methods/notes.md'),
    exercises: () => import('./copying-methods/exercises'),
    mdn: `${ARRAY}/toSorted`,
  },
  'group-by': {
    notes: () => import('./group-by/notes.md'),
    exercises: () => import('./group-by/exercises'),
    mdn: `${OBJECTS}/Object/groupBy`,
  },
  'chaining-methods': {
    notes: () => import('./chaining-methods/notes.md'),
    exercises: () => import('./chaining-methods/exercises'),
    mdn: `${MDN}/Web/JavaScript/Guide/Indexed_collections#array_methods`,
  },
  'map-parse-int': {
    notes: () => import('./map-parse-int/notes.md'),
    exercises: () => import('./map-parse-int/exercises'),
    mdn: `${OBJECTS}/parseInt`,
  },
} satisfies TopicContent;
