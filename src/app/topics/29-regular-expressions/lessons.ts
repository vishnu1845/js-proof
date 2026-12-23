import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';

// Topic 29 · Regular Expressions: the heavy part of each finished lesson.
export default {
  'regex-basics': {
    notes: () => import('./regex-basics/notes.md'),
    exercises: () => import('./regex-basics/exercises'),
    mdn: `${MDN}/Web/JavaScript/Guide/Regular_expressions`,
  },
  flags: {
    notes: () => import('./flags/notes.md'),
    exercises: () => import('./flags/exercises'),
    mdn: `${MDN}/Web/JavaScript/Guide/Regular_expressions#advanced_searching_with_flags`,
  },
  'character-classes': {
    notes: () => import('./character-classes/notes.md'),
    exercises: () => import('./character-classes/exercises'),
    mdn: `${MDN}/Web/JavaScript/Guide/Regular_expressions/Character_classes`,
  },
  quantifiers: {
    notes: () => import('./quantifiers/notes.md'),
    exercises: () => import('./quantifiers/exercises'),
    mdn: `${MDN}/Web/JavaScript/Guide/Regular_expressions/Quantifiers`,
  },
  groups: {
    notes: () => import('./groups/notes.md'),
    exercises: () => import('./groups/exercises'),
    mdn: `${MDN}/Web/JavaScript/Guide/Regular_expressions/Groups_and_backreferences`,
  },
  lookaround: {
    notes: () => import('./lookaround/notes.md'),
    exercises: () => import('./lookaround/exercises'),
    mdn: `${MDN}/Web/JavaScript/Guide/Regular_expressions/Assertions`,
  },
  'string-methods-with-regex': {
    notes: () => import('./string-methods-with-regex/notes.md'),
    exercises: () => import('./string-methods-with-regex/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/String/matchAll`,
  },
  'regexp-escape': {
    notes: () => import('./regexp-escape/notes.md'),
    exercises: () => import('./regexp-escape/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/RegExp/escape`,
  },
  'catastrophic-backtracking': {
    notes: () => import('./catastrophic-backtracking/notes.md'),
    exercises: () => import('./catastrophic-backtracking/exercises'),
    mdn: `${MDN}/Web/JavaScript/Guide/Regular_expressions/Quantifiers`,
  },
} satisfies TopicContent;
