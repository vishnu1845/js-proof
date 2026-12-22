import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';
const REF = `${MDN}/Web/JavaScript/Reference`;

// Topic 17 · References & Copying: the heavy part of each finished lesson.
export default {
  'value-vs-reference': {
    notes: () => import('./value-vs-reference/notes.md'),
    exercises: () => import('./value-vs-reference/exercises'),
    mdn: `${MDN}/Glossary/Primitive`,
  },
  'mutation-traps': {
    notes: () => import('./mutation-traps/notes.md'),
    exercises: () => import('./mutation-traps/exercises'),
    mdn: `${REF}/Global_Objects/Array/fill`,
  },
  'comparing-objects': {
    notes: () => import('./comparing-objects/notes.md'),
    exercises: () => import('./comparing-objects/exercises'),
    mdn: `${MDN}/Web/JavaScript/Guide/Equality_comparisons_and_sameness`,
  },
  'shallow-copy': {
    notes: () => import('./shallow-copy/notes.md'),
    exercises: () => import('./shallow-copy/exercises'),
    mdn: `${MDN}/Glossary/Shallow_copy`,
  },
  'deep-copy': {
    notes: () => import('./deep-copy/notes.md'),
    exercises: () => import('./deep-copy/exercises'),
    mdn: `${MDN}/Web/API/Window/structuredClone`,
  },
  'json-copy-trap': {
    notes: () => import('./json-copy-trap/notes.md'),
    exercises: () => import('./json-copy-trap/exercises'),
    mdn: `${REF}/Global_Objects/JSON/stringify`,
  },
} satisfies TopicContent;
