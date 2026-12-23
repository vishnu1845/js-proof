import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';

// Topic 43 · Observers & Workers: the heavy part of each finished lesson.
export default {
  'intersection-observer': {
    notes: () => import('./intersection-observer/notes.md'),
    exercises: () => import('./intersection-observer/exercises'),
    mdn: `${MDN}/Web/API/Intersection_Observer_API`,
  },
  'mutation-observer': {
    notes: () => import('./mutation-observer/notes.md'),
    exercises: () => import('./mutation-observer/exercises'),
    mdn: `${MDN}/Web/API/MutationObserver`,
  },
  'resize-observer': {
    notes: () => import('./resize-observer/notes.md'),
    exercises: () => import('./resize-observer/exercises'),
    mdn: `${MDN}/Web/API/ResizeObserver`,
  },
  'web-workers': {
    notes: () => import('./web-workers/notes.md'),
    exercises: () => import('./web-workers/exercises'),
    mdn: `${MDN}/Web/API/Web_Workers_API/Using_web_workers`,
  },
  'structured-clone-and-messages': {
    notes: () => import('./structured-clone-and-messages/notes.md'),
    exercises: () => import('./structured-clone-and-messages/exercises'),
    mdn: `${MDN}/Web/API/Web_Workers_API/Structured_clone_algorithm`,
  },
} satisfies TopicContent;
