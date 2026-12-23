import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';

// Topic 33 · Callbacks & Timers: the heavy part of each finished lesson.
export default {
  'sync-vs-async-callbacks': {
    notes: () => import('./sync-vs-async-callbacks/notes.md'),
    exercises: () => import('./sync-vs-async-callbacks/exercises'),
    mdn: `${MDN}/Glossary/Callback_function`,
  },
  'callback-hell': {
    notes: () => import('./callback-hell/notes.md'),
    exercises: () => import('./callback-hell/exercises'),
    mdn: `${MDN}/Learn_web_development/Extensions/Async_JS/Introducing#callbacks`,
  },
  'error-first-callbacks': {
    notes: () => import('./error-first-callbacks/notes.md'),
    exercises: () => import('./error-first-callbacks/exercises'),
    mdn: 'https://nodejs.org/api/errors.html#error-first-callbacks',
  },
  'set-timeout': {
    notes: () => import('./set-timeout/notes.md'),
    exercises: () => import('./set-timeout/exercises'),
    mdn: `${MDN}/Web/API/Window/setTimeout`,
  },
  'set-interval': {
    notes: () => import('./set-interval/notes.md'),
    exercises: () => import('./set-interval/exercises'),
    mdn: `${MDN}/Web/API/Window/setInterval`,
  },
  debounce: {
    notes: () => import('./debounce/notes.md'),
    exercises: () => import('./debounce/exercises'),
    mdn: `${MDN}/Glossary/Debounce`,
  },
  throttle: {
    notes: () => import('./throttle/notes.md'),
    exercises: () => import('./throttle/exercises'),
    mdn: `${MDN}/Glossary/Throttle`,
  },
  'request-animation-frame': {
    notes: () => import('./request-animation-frame/notes.md'),
    exercises: () => import('./request-animation-frame/exercises'),
    mdn: `${MDN}/Web/API/Window/requestAnimationFrame`,
  },
} satisfies TopicContent;
