import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';

// Topic 45 · Memory & Garbage Collection: the heavy part of each finished lesson.
export default {
  'stack-and-heap': {
    notes: () => import('./stack-and-heap/notes.md'),
    exercises: () => import('./stack-and-heap/exercises'),
    mdn: `${MDN}/Web/JavaScript/Guide/Memory_management`,
  },
  reachability: {
    notes: () => import('./reachability/notes.md'),
    exercises: () => import('./reachability/exercises'),
    mdn: `${MDN}/Web/JavaScript/Guide/Memory_management#garbage_collection`,
  },
  'mark-and-sweep': {
    notes: () => import('./mark-and-sweep/notes.md'),
    exercises: () => import('./mark-and-sweep/exercises'),
    mdn: `${MDN}/Web/JavaScript/Guide/Memory_management#mark-and-sweep_algorithm`,
  },
  'common-leaks': {
    notes: () => import('./common-leaks/notes.md'),
    exercises: () => import('./common-leaks/exercises'),
    mdn: `${MDN}/Web/JavaScript/Guide/Memory_management`,
  },
  'detached-dom': {
    notes: () => import('./detached-dom/notes.md'),
    exercises: () => import('./detached-dom/exercises'),
    mdn: `${MDN}/Web/API/Element/remove`,
  },
  'finding-leaks': {
    notes: () => import('./finding-leaks/notes.md'),
    exercises: () => import('./finding-leaks/exercises'),
    mdn: 'https://developer.chrome.com/docs/devtools/memory-problems',
  },
} satisfies TopicContent;
