import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';

// Topic 42 · Browser Storage: the heavy part of each finished lesson.
export default {
  'local-and-session-storage': {
    notes: () => import('./local-and-session-storage/notes.md'),
    exercises: () => import('./local-and-session-storage/exercises'),
    mdn: `${MDN}/Web/API/Web_Storage_API`,
  },
  'storing-objects': {
    notes: () => import('./storing-objects/notes.md'),
    exercises: () => import('./storing-objects/exercises'),
    mdn: `${MDN}/Web/API/Storage/setItem`,
  },
  'storage-event': {
    notes: () => import('./storage-event/notes.md'),
    exercises: () => import('./storage-event/exercises'),
    mdn: `${MDN}/Web/API/Window/storage_event`,
  },
  cookies: {
    notes: () => import('./cookies/notes.md'),
    exercises: () => import('./cookies/exercises'),
    mdn: `${MDN}/Web/HTTP/Guides/Cookies`,
  },
  indexeddb: {
    notes: () => import('./indexeddb/notes.md'),
    exercises: () => import('./indexeddb/exercises'),
    mdn: `${MDN}/Web/API/IndexedDB_API/Using_IndexedDB`,
  },
  'what-to-store-where': {
    notes: () => import('./what-to-store-where/notes.md'),
    exercises: () => import('./what-to-store-where/exercises'),
    mdn: `${MDN}/Web/API/Storage_API`,
  },
} satisfies TopicContent;
