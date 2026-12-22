import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';
const OBJECT = `${MDN}/Web/JavaScript/Reference/Global_Objects/Object`;

// Topic 19 · Property Descriptors, Getters & Setters: the heavy part of each finished lesson.
export default {
  'property-flags': {
    notes: () => import('./property-flags/notes.md'),
    exercises: () => import('./property-flags/exercises'),
    mdn: `${OBJECT}/getOwnPropertyDescriptor`,
  },
  'define-property': {
    notes: () => import('./define-property/notes.md'),
    exercises: () => import('./define-property/exercises'),
    mdn: `${OBJECT}/defineProperty`,
  },
  'getters-and-setters': {
    notes: () => import('./getters-and-setters/notes.md'),
    exercises: () => import('./getters-and-setters/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Functions/get`,
  },
  'freeze-seal-prevent': {
    notes: () => import('./freeze-seal-prevent/notes.md'),
    exercises: () => import('./freeze-seal-prevent/exercises'),
    mdn: `${OBJECT}/freeze`,
  },
  'deep-freeze': {
    notes: () => import('./deep-freeze/notes.md'),
    exercises: () => import('./deep-freeze/exercises'),
    mdn: `${OBJECT}/freeze#deep_freezing`,
  },
  'enumerability-and-ownership': {
    notes: () => import('./enumerability-and-ownership/notes.md'),
    exercises: () => import('./enumerability-and-ownership/exercises'),
    mdn: `${MDN}/Web/JavaScript/Guide/Enumerability_and_ownership_of_properties`,
  },
} satisfies TopicContent;
