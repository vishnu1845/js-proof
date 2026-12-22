import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';
const REF = `${MDN}/Web/JavaScript/Reference`;

// Topic 16 · Objects: the heavy part of each finished lesson.
export default {
  'object-literals': {
    notes: () => import('./object-literals/notes.md'),
    exercises: () => import('./object-literals/exercises'),
    mdn: `${REF}/Operators/Object_initializer`,
  },
  'property-access': {
    notes: () => import('./property-access/notes.md'),
    exercises: () => import('./property-access/exercises'),
    mdn: `${REF}/Operators/Property_accessors`,
  },
  'checking-properties': {
    notes: () => import('./checking-properties/notes.md'),
    exercises: () => import('./checking-properties/exercises'),
    mdn: `${REF}/Global_Objects/Object/hasOwn`,
  },
  'deleting-properties': {
    notes: () => import('./deleting-properties/notes.md'),
    exercises: () => import('./deleting-properties/exercises'),
    mdn: `${REF}/Operators/delete`,
  },
  'property-order': {
    notes: () => import('./property-order/notes.md'),
    exercises: () => import('./property-order/exercises'),
    mdn: `${REF}/Global_Objects/Object/keys`,
  },
  'keys-values-entries': {
    notes: () => import('./keys-values-entries/notes.md'),
    exercises: () => import('./keys-values-entries/exercises'),
    mdn: `${REF}/Global_Objects/Object/entries`,
  },
  'optional-chaining': {
    notes: () => import('./optional-chaining/notes.md'),
    exercises: () => import('./optional-chaining/exercises'),
    mdn: `${REF}/Operators/Optional_chaining`,
  },
  'object-methods': {
    notes: () => import('./object-methods/notes.md'),
    exercises: () => import('./object-methods/exercises'),
    mdn: `${REF}/Functions/Method_definitions`,
  },
} satisfies TopicContent;
