import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';
const REF = `${MDN}/Web/JavaScript/Reference`;
const CLASSES = `${REF}/Classes`;

// Topic 21 · Classes: the heavy part of each finished lesson.
export default {
  'class-syntax': {
    notes: () => import('./class-syntax/notes.md'),
    exercises: () => import('./class-syntax/exercises'),
    mdn: CLASSES,
  },
  'constructor-and-methods': {
    notes: () => import('./constructor-and-methods/notes.md'),
    exercises: () => import('./constructor-and-methods/exercises'),
    mdn: `${CLASSES}/constructor`,
  },
  'class-fields': {
    notes: () => import('./class-fields/notes.md'),
    exercises: () => import('./class-fields/exercises'),
    mdn: `${CLASSES}/Public_class_fields`,
  },
  'private-fields': {
    notes: () => import('./private-fields/notes.md'),
    exercises: () => import('./private-fields/exercises'),
    mdn: `${CLASSES}/Private_properties`,
  },
  'private-in-check': {
    notes: () => import('./private-in-check/notes.md'),
    exercises: () => import('./private-in-check/exercises'),
    mdn: `${CLASSES}/Private_properties#checking_if_a_private_field_exists`,
  },
  'static-members': {
    notes: () => import('./static-members/notes.md'),
    exercises: () => import('./static-members/exercises'),
    mdn: `${CLASSES}/static`,
  },
  'accessors-in-classes': {
    notes: () => import('./accessors-in-classes/notes.md'),
    exercises: () => import('./accessors-in-classes/exercises'),
    mdn: `${REF}/Functions/get`,
  },
  'extends-and-super': {
    notes: () => import('./extends-and-super/notes.md'),
    exercises: () => import('./extends-and-super/exercises'),
    mdn: `${CLASSES}/extends`,
  },
  'extending-built-ins': {
    notes: () => import('./extending-built-ins/notes.md'),
    exercises: () => import('./extending-built-ins/exercises'),
    mdn: `${REF}/Global_Objects/Error#custom_error_types`,
  },
  mixins: {
    notes: () => import('./mixins/notes.md'),
    exercises: () => import('./mixins/exercises'),
    mdn: `${CLASSES}/extends#mix-ins`,
  },
  'class-vs-function': {
    notes: () => import('./class-vs-function/notes.md'),
    exercises: () => import('./class-vs-function/exercises'),
    mdn: `${MDN}/Web/JavaScript/Guide/Using_classes`,
  },
  'four-pillars': {
    notes: () => import('./four-pillars/notes.md'),
    exercises: () => import('./four-pillars/exercises'),
    mdn: `${MDN}/Learn_web_development/Extensions/Advanced_JavaScript_objects/Object-oriented_programming`,
  },
} satisfies TopicContent;
