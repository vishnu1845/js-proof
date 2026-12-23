import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';

// Topic 44 · Page Loading & Rendering: the heavy part of each finished lesson.
export default {
  'script-loading': {
    notes: () => import('./script-loading/notes.md'),
    exercises: () => import('./script-loading/exercises'),
    mdn: `${MDN}/Web/HTML/Reference/Elements/script`,
  },
  'dom-content-loaded': {
    notes: () => import('./dom-content-loaded/notes.md'),
    exercises: () => import('./dom-content-loaded/exercises'),
    mdn: `${MDN}/Web/API/Document/DOMContentLoaded_event`,
  },
  'critical-rendering-path': {
    notes: () => import('./critical-rendering-path/notes.md'),
    exercises: () => import('./critical-rendering-path/exercises'),
    mdn: `${MDN}/Web/Performance/Guides/Critical_rendering_path`,
  },
  'long-tasks': {
    notes: () => import('./long-tasks/notes.md'),
    exercises: () => import('./long-tasks/exercises'),
    mdn: `${MDN}/Web/API/PerformanceLongTaskTiming`,
  },
  'visibility-and-unload': {
    notes: () => import('./visibility-and-unload/notes.md'),
    exercises: () => import('./visibility-and-unload/exercises'),
    mdn: `${MDN}/Web/API/Document/visibilitychange_event`,
  },
} satisfies TopicContent;
