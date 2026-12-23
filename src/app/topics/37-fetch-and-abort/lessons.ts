import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';

// Topic 37 · fetch, AbortController & Networking: the heavy part of each finished lesson.
export default {
  'fetch-basics': {
    notes: () => import('./fetch-basics/notes.md'),
    exercises: () => import('./fetch-basics/exercises'),
    mdn: `${MDN}/Web/API/Fetch_API/Using_Fetch`,
  },
  'response-ok': {
    notes: () => import('./response-ok/notes.md'),
    exercises: () => import('./response-ok/exercises'),
    mdn: `${MDN}/Web/API/Response/ok`,
  },
  'sending-data': {
    notes: () => import('./sending-data/notes.md'),
    exercises: () => import('./sending-data/exercises'),
    mdn: `${MDN}/Web/API/Fetch_API/Using_Fetch#setting_the_body`,
  },
  'abort-controller': {
    notes: () => import('./abort-controller/notes.md'),
    exercises: () => import('./abort-controller/exercises'),
    mdn: `${MDN}/Web/API/AbortController`,
  },
  'race-conditions': {
    notes: () => import('./race-conditions/notes.md'),
    exercises: () => import('./race-conditions/exercises'),
    mdn: `${MDN}/Web/API/AbortController`,
  },
  'retries-and-backoff': {
    notes: () => import('./retries-and-backoff/notes.md'),
    exercises: () => import('./retries-and-backoff/exercises'),
    mdn: `${MDN}/Web/HTTP/Reference/Headers/Retry-After`,
  },
  'cors-basics': {
    notes: () => import('./cors-basics/notes.md'),
    exercises: () => import('./cors-basics/exercises'),
    mdn: `${MDN}/Web/HTTP/Guides/CORS`,
  },
} satisfies TopicContent;
