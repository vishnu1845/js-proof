import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';

// Topic 38 · Modules: the heavy part of each finished lesson.
export default {
  'why-modules': {
    notes: () => import('./why-modules/notes.md'),
    exercises: () => import('./why-modules/exercises'),
    mdn: `${MDN}/Web/JavaScript/Guide/Modules`,
  },
  'named-and-default': {
    notes: () => import('./named-and-default/notes.md'),
    exercises: () => import('./named-and-default/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Statements/export`,
  },
  'live-bindings': {
    notes: () => import('./live-bindings/notes.md'),
    exercises: () => import('./live-bindings/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Statements/import#imported_values_can_only_be_modified_by_the_exporter`,
  },
  'module-scope': {
    notes: () => import('./module-scope/notes.md'),
    exercises: () => import('./module-scope/exercises'),
    mdn: `${MDN}/Web/JavaScript/Guide/Modules#other_differences_between_modules_and_classic_scripts`,
  },
  'dynamic-import': {
    notes: () => import('./dynamic-import/notes.md'),
    exercises: () => import('./dynamic-import/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Operators/import`,
  },
  'import-meta': {
    notes: () => import('./import-meta/notes.md'),
    exercises: () => import('./import-meta/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Operators/import.meta`,
  },
  'import-attributes': {
    notes: () => import('./import-attributes/notes.md'),
    exercises: () => import('./import-attributes/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Statements/import/with`,
  },
  'esm-vs-commonjs': {
    notes: () => import('./esm-vs-commonjs/notes.md'),
    exercises: () => import('./esm-vs-commonjs/exercises'),
    mdn: 'https://nodejs.org/api/esm.html#interoperability-with-commonjs',
  },
  'circular-imports': {
    notes: () => import('./circular-imports/notes.md'),
    exercises: () => import('./circular-imports/exercises'),
    mdn: `${MDN}/Web/JavaScript/Guide/Modules#cyclic_imports`,
  },
} satisfies TopicContent;
