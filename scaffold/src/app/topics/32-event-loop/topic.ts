import { Topic } from '@core/models/topic.model';

export const eventLoopTopic: Topic = {
  id: 32,
  slug: 'event-loop',
  title: 'The Event Loop',
  part: 'async',
  level: 'core',
  hero: true,
  outline: [
    'single-thread',    // One thread, one call stack
    'host-apis',        // Who runs the timer? Browser & Node APIs
    'task-queue',       // Tasks (macrotasks)
    'microtask-queue',  // Microtasks: promises & queueMicrotask · Web API
    'rendering-step',   // Where rendering fits
    'ordering-puzzles', // sync → microtasks → tasks: ordering puzzles
    'starvation',       // Blocking & microtask starvation
    'node-event-loop',  // Node: nextTick, setImmediate and phases · Node
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built,
  // and `content: () => import('./lessons')` with the first one.
  lessons: [],
};
