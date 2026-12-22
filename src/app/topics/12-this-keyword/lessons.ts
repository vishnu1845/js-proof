import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';

// Topic 12 · this in Every Context: the heavy part of each finished lesson.
export default {
  'this-is-decided-at-call-time': {
    notes: () => import('./this-is-decided-at-call-time/notes.md'),
    exercises: () => import('./this-is-decided-at-call-time/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Operators/this`,
  },
  'default-binding': {
    notes: () => import('./default-binding/notes.md'),
    exercises: () => import('./default-binding/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Strict_mode`,
  },
  'implicit-binding': {
    notes: () => import('./implicit-binding/notes.md'),
    exercises: () => import('./implicit-binding/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Operators/this#function_context`,
  },
  'lost-this': {
    notes: () => import('./lost-this/notes.md'),
    exercises: () => import('./lost-this/exercises'),
    mdn: `${MDN}/Web/API/Window/setTimeout#the_this_problem`,
  },
  'explicit-binding': {
    notes: () => import('./explicit-binding/notes.md'),
    exercises: () => import('./explicit-binding/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Function/bind`,
  },
  'new-binding': {
    notes: () => import('./new-binding/notes.md'),
    exercises: () => import('./new-binding/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Operators/new`,
  },
  'arrow-this': {
    notes: () => import('./arrow-this/notes.md'),
    exercises: () => import('./arrow-this/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Functions/Arrow_functions`,
  },
  'this-in-classes-and-events': {
    notes: () => import('./this-in-classes-and-events/notes.md'),
    exercises: () => import('./this-in-classes-and-events/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Classes/Public_class_fields`,
  },
  'this-precedence': {
    notes: () => import('./this-precedence/notes.md'),
    exercises: () => import('./this-precedence/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Operators/this`,
  },
} satisfies TopicContent;
