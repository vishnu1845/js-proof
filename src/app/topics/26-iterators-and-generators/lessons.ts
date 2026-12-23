import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';

// Topic 26 · Iterators & Generators: the heavy part of each finished lesson.
export default {
  'iteration-protocols': {
    notes: () => import('./iteration-protocols/notes.md'),
    exercises: () => import('./iteration-protocols/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Iteration_protocols`,
  },
  'custom-iterables': {
    notes: () => import('./custom-iterables/notes.md'),
    exercises: () => import('./custom-iterables/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Symbol/iterator`,
  },
  generators: {
    notes: () => import('./generators/notes.md'),
    exercises: () => import('./generators/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Statements/function*`,
  },
  'infinite-sequences': {
    notes: () => import('./infinite-sequences/notes.md'),
    exercises: () => import('./infinite-sequences/exercises'),
    mdn: `${MDN}/Web/JavaScript/Guide/Iterators_and_generators`,
  },
  'generator-two-way': {
    notes: () => import('./generator-two-way/notes.md'),
    exercises: () => import('./generator-two-way/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Generator/next`,
  },
  'yield-delegation': {
    notes: () => import('./yield-delegation/notes.md'),
    exercises: () => import('./yield-delegation/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Operators/yield*`,
  },
  'iterator-helpers': {
    notes: () => import('./iterator-helpers/notes.md'),
    exercises: () => import('./iterator-helpers/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Iterator#iterator_helper_methods`,
  },
  'iterator-concat': {
    notes: () => import('./iterator-concat/notes.md'),
    exercises: () => import('./iterator-concat/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Iterator/concat`,
  },
} satisfies TopicContent;
