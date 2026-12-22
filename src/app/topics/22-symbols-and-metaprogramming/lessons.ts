import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';
const GLOBALS = `${MDN}/Web/JavaScript/Reference/Global_Objects`;

// Topic 22 · Symbols, Proxy & Reflect: the heavy part of each finished lesson.
export default {
  'symbols-in-depth': {
    notes: () => import('./symbols-in-depth/notes.md'),
    exercises: () => import('./symbols-in-depth/exercises'),
    mdn: `${GLOBALS}/Symbol`,
  },
  'well-known-symbols': {
    notes: () => import('./well-known-symbols/notes.md'),
    exercises: () => import('./well-known-symbols/exercises'),
    mdn: `${GLOBALS}/Symbol#well-known_symbols`,
  },
  proxy: {
    notes: () => import('./proxy/notes.md'),
    exercises: () => import('./proxy/exercises'),
    mdn: `${GLOBALS}/Proxy`,
  },
  reflect: {
    notes: () => import('./reflect/notes.md'),
    exercises: () => import('./reflect/exercises'),
    mdn: `${GLOBALS}/Reflect`,
  },
  'proxy-use-cases': {
    notes: () => import('./proxy-use-cases/notes.md'),
    exercises: () => import('./proxy-use-cases/exercises'),
    mdn: `${MDN}/Web/JavaScript/Guide/Meta_programming`,
  },
  'reactivity-with-proxy': {
    notes: () => import('./reactivity-with-proxy/notes.md'),
    exercises: () => import('./reactivity-with-proxy/exercises'),
    mdn: `${GLOBALS}/Proxy/Proxy/set`,
  },
} satisfies TopicContent;
