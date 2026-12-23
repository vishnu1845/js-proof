import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';

// Topic 52 · Design Patterns in JavaScript: the heavy part of each finished lesson.
export default {
  'module-and-singleton': {
    notes: () => import('./module-and-singleton/notes.md'),
    exercises: () => import('./module-and-singleton/exercises'),
    mdn: `${MDN}/Web/JavaScript/Guide/Modules`,
  },
  factory: {
    notes: () => import('./factory/notes.md'),
    exercises: () => import('./factory/exercises'),
    mdn: `${MDN}/Web/JavaScript/Guide/Working_with_objects`,
  },
  'observer-pub-sub': {
    notes: () => import('./observer-pub-sub/notes.md'),
    exercises: () => import('./observer-pub-sub/exercises'),
    mdn: `${MDN}/Web/API/EventTarget`,
  },
  strategy: {
    notes: () => import('./strategy/notes.md'),
    exercises: () => import('./strategy/exercises'),
    mdn: 'https://www.patterns.dev/',
  },
  decorator: {
    notes: () => import('./decorator/notes.md'),
    exercises: () => import('./decorator/exercises'),
    mdn: 'https://www.patterns.dev/',
  },
  'proxy-pattern': {
    notes: () => import('./proxy-pattern/notes.md'),
    exercises: () => import('./proxy-pattern/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/Proxy`,
  },
  'solid-in-js': {
    notes: () => import('./solid-in-js/notes.md'),
    exercises: () => import('./solid-in-js/exercises'),
    mdn: 'https://en.wikipedia.org/wiki/SOLID',
  },
} satisfies TopicContent;
