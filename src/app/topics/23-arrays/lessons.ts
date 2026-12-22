import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';
const ARRAY = `${MDN}/Web/JavaScript/Reference/Global_Objects/Array`;

// Topic 23 · Arrays: the heavy part of each finished lesson.
export default {
  'creating-arrays': {
    notes: () => import('./creating-arrays/notes.md'),
    exercises: () => import('./creating-arrays/exercises'),
    mdn: `${ARRAY}/from`,
  },
  'length-and-holes': {
    notes: () => import('./length-and-holes/notes.md'),
    exercises: () => import('./length-and-holes/exercises'),
    mdn: `${ARRAY}/length`,
  },
  'add-and-remove': {
    notes: () => import('./add-and-remove/notes.md'),
    exercises: () => import('./add-and-remove/exercises'),
    mdn: `${ARRAY}/push`,
  },
  'slice-vs-splice': {
    notes: () => import('./slice-vs-splice/notes.md'),
    exercises: () => import('./slice-vs-splice/exercises'),
    mdn: `${ARRAY}/splice`,
  },
  'finding-items': {
    notes: () => import('./finding-items/notes.md'),
    exercises: () => import('./finding-items/exercises'),
    mdn: `${ARRAY}/includes`,
  },
  'at-method': {
    notes: () => import('./at-method/notes.md'),
    exercises: () => import('./at-method/exercises'),
    mdn: `${ARRAY}/at`,
  },
  'flat-and-flatmap': {
    notes: () => import('./flat-and-flatmap/notes.md'),
    exercises: () => import('./flat-and-flatmap/exercises'),
    mdn: `${ARRAY}/flatMap`,
  },
  'array-like-and-iterables': {
    notes: () => import('./array-like-and-iterables/notes.md'),
    exercises: () => import('./array-like-and-iterables/exercises'),
    mdn: `${MDN}/Web/JavaScript/Guide/Indexed_collections#working_with_array-like_objects`,
  },
} satisfies TopicContent;
