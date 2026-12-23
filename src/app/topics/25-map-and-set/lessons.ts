import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';
const OBJECTS = `${MDN}/Web/JavaScript/Reference/Global_Objects`;

// Topic 25 · Map, Set & Weak Collections: the heavy part of each finished lesson.
export default {
  map: {
    notes: () => import('./map/notes.md'),
    exercises: () => import('./map/exercises'),
    mdn: `${OBJECTS}/Map`,
  },
  set: {
    notes: () => import('./set/notes.md'),
    exercises: () => import('./set/exercises'),
    mdn: `${OBJECTS}/Set`,
  },
  'set-methods': {
    notes: () => import('./set-methods/notes.md'),
    exercises: () => import('./set-methods/exercises'),
    mdn: `${OBJECTS}/Set#set_composition`,
  },
  'map-upsert': {
    notes: () => import('./map-upsert/notes.md'),
    exercises: () => import('./map-upsert/exercises'),
    mdn: `${OBJECTS}/Map/getOrInsert`,
  },
  'weakmap-and-weakset': {
    notes: () => import('./weakmap-and-weakset/notes.md'),
    exercises: () => import('./weakmap-and-weakset/exercises'),
    mdn: `${OBJECTS}/WeakMap`,
  },
  'weakref-and-finalization': {
    notes: () => import('./weakref-and-finalization/notes.md'),
    exercises: () => import('./weakref-and-finalization/exercises'),
    mdn: `${OBJECTS}/WeakRef`,
  },
  'choosing-a-collection': {
    notes: () => import('./choosing-a-collection/notes.md'),
    exercises: () => import('./choosing-a-collection/exercises'),
    mdn: `${MDN}/Web/JavaScript/Guide/Keyed_collections`,
  },
} satisfies TopicContent;
