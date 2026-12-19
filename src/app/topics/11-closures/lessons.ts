import { TopicContent } from '@core/models/topic.model';

const MDN_CLOSURES = 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures';

// Topic 11 · Scope Chain & Closures: the heavy part of each finished lesson.
export default {
  'lexical-scope': {
    notes: () => import('./lexical-scope/notes.md'),
    exercises: () => import('./lexical-scope/exercises'),
    mdn: `${MDN_CLOSURES}#lexical_scoping`,
  },
  'scope-chain': {
    notes: () => import('./scope-chain/notes.md'),
    exercises: () => import('./scope-chain/exercises'),
    mdn: 'https://developer.mozilla.org/en-US/docs/Glossary/Scope',
  },
  'what-is-a-closure': {
    notes: () => import('./what-is-a-closure/notes.md'),
    exercises: () => import('./what-is-a-closure/exercises'),
    mdn: MDN_CLOSURES,
  },
  'private-state': {
    notes: () => import('./private-state/notes.md'),
    exercises: () => import('./private-state/exercises'),
    mdn: `${MDN_CLOSURES}#emulating_private_methods_with_closures`,
  },
  'closures-in-loops': {
    notes: () => import('./closures-in-loops/notes.md'),
    exercises: () => import('./closures-in-loops/exercises'),
    mdn: `${MDN_CLOSURES}#creating_closures_in_loops_a_common_mistake`,
  },
  'module-pattern': {
    notes: () => import('./module-pattern/notes.md'),
    exercises: () => import('./module-pattern/exercises'),
    mdn: 'https://developer.mozilla.org/en-US/docs/Glossary/IIFE',
  },
  'closure-use-cases': {
    notes: () => import('./closure-use-cases/notes.md'),
    exercises: () => import('./closure-use-cases/exercises'),
    mdn: MDN_CLOSURES,
  },
  'closures-and-memory': {
    notes: () => import('./closures-and-memory/notes.md'),
    exercises: () => import('./closures-and-memory/exercises'),
    mdn: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Memory_management',
  },
} satisfies TopicContent;
