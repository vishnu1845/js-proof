import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';

// Topic 30 · Typed Arrays & Binary Data: the heavy part of each finished lesson.
export default {
  'array-buffer': {
    notes: () => import('./array-buffer/notes.md'),
    exercises: () => import('./array-buffer/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/ArrayBuffer`,
  },
  'typed-arrays': {
    notes: () => import('./typed-arrays/notes.md'),
    exercises: () => import('./typed-arrays/exercises'),
    mdn: `${MDN}/Web/JavaScript/Guide/Typed_arrays`,
  },
  'data-view': {
    notes: () => import('./data-view/notes.md'),
    exercises: () => import('./data-view/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/DataView`,
  },
  'text-encoder': {
    notes: () => import('./text-encoder/notes.md'),
    exercises: () => import('./text-encoder/exercises'),
    mdn: `${MDN}/Web/API/TextEncoder`,
  },
  'base64-and-hex': {
    notes: () => import('./base64-and-hex/notes.md'),
    exercises: () => import('./base64-and-hex/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Uint8Array/toBase64`,
  },
  'blob-and-file': {
    notes: () => import('./blob-and-file/notes.md'),
    exercises: () => import('./blob-and-file/exercises'),
    mdn: `${MDN}/Web/API/Blob`,
  },
} satisfies TopicContent;
