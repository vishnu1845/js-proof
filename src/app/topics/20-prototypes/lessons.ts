import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';

// Topic 20 · Prototypes & Inheritance: the heavy part of each finished lesson.
export default {
  'what-is-a-prototype': {
    notes: () => import('./what-is-a-prototype/notes.md'),
    exercises: () => import('./what-is-a-prototype/exercises'),
    mdn: `${MDN}/Web/JavaScript/Inheritance_and_the_prototype_chain`,
  },
  'prototype-chain': {
    notes: () => import('./prototype-chain/notes.md'),
    exercises: () => import('./prototype-chain/exercises'),
    mdn: `${MDN}/Web/JavaScript/Inheritance_and_the_prototype_chain#inheritance_with_the_prototype_chain`,
  },
  'proto-vs-prototype': {
    notes: () => import('./proto-vs-prototype/notes.md'),
    exercises: () => import('./proto-vs-prototype/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Object/proto`,
  },
  'constructor-functions': {
    notes: () => import('./constructor-functions/notes.md'),
    exercises: () => import('./constructor-functions/exercises'),
    mdn: `${MDN}/Web/JavaScript/Inheritance_and_the_prototype_chain#constructors`,
  },
  'what-new-does': {
    notes: () => import('./what-new-does/notes.md'),
    exercises: () => import('./what-new-does/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Operators/new`,
  },
  'object-create': {
    notes: () => import('./object-create/notes.md'),
    exercises: () => import('./object-create/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Object/create`,
  },
  'native-prototypes': {
    notes: () => import('./native-prototypes/notes.md'),
    exercises: () => import('./native-prototypes/exercises'),
    mdn: `${MDN}/Web/JavaScript/Inheritance_and_the_prototype_chain#bad_practice_extension_of_native_prototypes`,
  },
  instanceof: {
    notes: () => import('./instanceof/notes.md'),
    exercises: () => import('./instanceof/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Operators/instanceof`,
  },
  'shadowing-properties': {
    notes: () => import('./shadowing-properties/notes.md'),
    exercises: () => import('./shadowing-properties/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Object/hasOwn`,
  },
} satisfies TopicContent;
