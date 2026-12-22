import { Topic } from '@core/models/topic.model';

export const eventLoopTopic: Topic = {
  id: 32,
  slug: 'event-loop',
  title: 'The Event Loop',
  part: 'async',
  level: 'core',
  hero: true,
  outline: [
    'single-thread', // One thread, one call stack
    'host-apis', // Who runs the timer? Browser & Node APIs
    'task-queue', // Tasks (macrotasks)
    'microtask-queue', // Microtasks: promises & queueMicrotask · Web API
    'rendering-step', // Where rendering fits
    'ordering-puzzles', // sync → microtasks → tasks: ordering puzzles
    'starvation', // Blocking & microtask starvation
    'node-event-loop', // Node: nextTick, setImmediate and phases · Node
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built.
  lessons: [
    { slug: 'single-thread', title: 'One thread, one call stack', es: 'es2015' },
    { slug: 'host-apis', title: 'Who runs the timer? Browser & Node APIs', es: 'web' },
    { slug: 'task-queue', title: 'Tasks (macrotasks)', es: 'web' },
    { slug: 'microtask-queue', title: 'Microtasks: promises & queueMicrotask', es: 'web' },
    { slug: 'rendering-step', title: 'Where rendering fits', es: 'web' },
    {
      slug: 'ordering-puzzles',
      title: 'sync → microtasks → tasks: ordering puzzles',
      es: 'es2017',
    },
    { slug: 'starvation', title: 'Blocking & microtask starvation', es: 'es2021' },
    { slug: 'node-event-loop', title: 'Node: nextTick, setImmediate and phases', es: 'node' },
  ],
  content: () => import('./lessons'),
};
