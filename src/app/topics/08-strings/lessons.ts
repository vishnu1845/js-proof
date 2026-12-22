import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';

// Topic 08 · Strings & Unicode: the heavy part of each finished lesson.
export default {
  'string-basics': {
    notes: () => import('./string-basics/notes.md'),
    exercises: () => import('./string-basics/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/String`,
  },
  'template-literals': {
    notes: () => import('./template-literals/notes.md'),
    exercises: () => import('./template-literals/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Template_literals`,
  },
  'tagged-templates': {
    notes: () => import('./tagged-templates/notes.md'),
    exercises: () => import('./tagged-templates/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Template_literals#tagged_templates`,
  },
  'searching-strings': {
    notes: () => import('./searching-strings/notes.md'),
    exercises: () => import('./searching-strings/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/String/includes`,
  },
  'slicing-strings': {
    notes: () => import('./slicing-strings/notes.md'),
    exercises: () => import('./slicing-strings/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/String/slice`,
  },
  'changing-strings': {
    notes: () => import('./changing-strings/notes.md'),
    exercises: () => import('./changing-strings/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/String/replaceAll`,
  },
  'comparing-strings': {
    notes: () => import('./comparing-strings/notes.md'),
    exercises: () => import('./comparing-strings/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/String/localeCompare`,
  },
  'unicode-and-length': {
    notes: () => import('./unicode-and-length/notes.md'),
    exercises: () => import('./unicode-and-length/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/String#utf-16_characters_unicode_code_points_and_grapheme_clusters`,
  },
  'well-formed-strings': {
    notes: () => import('./well-formed-strings/notes.md'),
    exercises: () => import('./well-formed-strings/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/String/isWellFormed`,
  },
} satisfies TopicContent;
