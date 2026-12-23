import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';

// Topic 27 · JSON: the heavy part of each finished lesson.
export default {
  'json-format': {
    notes: () => import('./json-format/notes.md'),
    exercises: () => import('./json-format/exercises'),
    mdn: `${MDN}/Learn_web_development/Core/Scripting/JSON`,
  },
  stringify: {
    notes: () => import('./stringify/notes.md'),
    exercises: () => import('./stringify/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/JSON/stringify`,
  },
  'replacer-and-space': {
    notes: () => import('./replacer-and-space/notes.md'),
    exercises: () => import('./replacer-and-space/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/JSON/stringify#parameters`,
  },
  'parse-and-reviver': {
    notes: () => import('./parse-and-reviver/notes.md'),
    exercises: () => import('./parse-and-reviver/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/JSON/parse`,
  },
  'json-edge-cases': {
    notes: () => import('./json-edge-cases/notes.md'),
    exercises: () => import('./json-edge-cases/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Errors/Cyclic_object_value`,
  },
  'json-source-text': {
    notes: () => import('./json-source-text/notes.md'),
    exercises: () => import('./json-source-text/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/JSON/rawJSON`,
  },
  'json-modules': {
    notes: () => import('./json-modules/notes.md'),
    exercises: () => import('./json-modules/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Statements/import/with`,
  },
} satisfies TopicContent;
