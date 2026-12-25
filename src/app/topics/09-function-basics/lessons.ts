import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';

// Topic 09 · Functions: the heavy part of each finished lesson.
export default {
  'declaration-vs-expression': {
    notes: () => import('./declaration-vs-expression/notes.md'),
    exercises: () => import('./declaration-vs-expression/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Operators/function`,
  },
  'parameters-and-arguments': {
    notes: () => import('./parameters-and-arguments/notes.md'),
    exercises: () => import('./parameters-and-arguments/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Functions`,
  },
  'default-parameters': {
    notes: () => import('./default-parameters/notes.md'),
    exercises: () => import('./default-parameters/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Functions/Default_parameters`,
  },
  'rest-parameters': {
    notes: () => import('./rest-parameters/notes.md'),
    exercises: () => import('./rest-parameters/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Functions/rest_parameters`,
  },
  'arrow-functions': {
    notes: () => import('./arrow-functions/notes.md'),
    exercises: () => import('./arrow-functions/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Functions/Arrow_functions`,
  },
  'first-class-functions': {
    notes: () => import('./first-class-functions/notes.md'),
    exercises: () => import('./first-class-functions/exercises'),
    mdn: `${MDN}/Glossary/First-class_Function`,
  },
  iife: {
    notes: () => import('./iife/notes.md'),
    exercises: () => import('./iife/exercises'),
    mdn: `${MDN}/Glossary/IIFE`,
  },
  'function-object': {
    notes: () => import('./function-object/notes.md'),
    exercises: () => import('./function-object/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Function`,
  },
} satisfies TopicContent;
