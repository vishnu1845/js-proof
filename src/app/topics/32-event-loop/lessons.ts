import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';

// Topic 32 · The Event Loop: the heavy part of each finished lesson.
export default {
  'single-thread': {
    notes: () => import('./single-thread/notes.md'),
    exercises: () => import('./single-thread/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Execution_model`,
  },
  'host-apis': {
    notes: () => import('./host-apis/notes.md'),
    exercises: () => import('./host-apis/exercises'),
    mdn: `${MDN}/Web/API/Window/setTimeout`,
  },
  'task-queue': {
    notes: () => import('./task-queue/notes.md'),
    exercises: () => import('./task-queue/exercises'),
    mdn: `${MDN}/Web/API/HTML_DOM_API/Microtask_guide`,
  },
  'microtask-queue': {
    notes: () => import('./microtask-queue/notes.md'),
    exercises: () => import('./microtask-queue/exercises'),
    mdn: `${MDN}/Web/API/Window/queueMicrotask`,
  },
  'rendering-step': {
    notes: () => import('./rendering-step/notes.md'),
    exercises: () => import('./rendering-step/exercises'),
    mdn: `${MDN}/Web/API/Window/requestAnimationFrame`,
  },
  'ordering-puzzles': {
    notes: () => import('./ordering-puzzles/notes.md'),
    exercises: () => import('./ordering-puzzles/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Execution_model#job_queue_and_event_loop`,
  },
  starvation: {
    notes: () => import('./starvation/notes.md'),
    exercises: () => import('./starvation/exercises'),
    mdn: `${MDN}/Web/API/Scheduler/yield`,
  },
  'node-event-loop': {
    notes: () => import('./node-event-loop/notes.md'),
    exercises: () => import('./node-event-loop/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Execution_model`,
  },
} satisfies TopicContent;
