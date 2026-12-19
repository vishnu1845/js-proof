import { Topic } from '@core/models/topic.model';

export const memoryTopic: Topic = {
  id: 45,
  slug: 'memory',
  title: 'Memory & Garbage Collection',
  part: 'internals',
  level: 'advanced',
  outline: [
    'stack-and-heap', // Stack vs heap
    'reachability',   // Reachability
    'mark-and-sweep', // Mark and sweep
    'common-leaks',   // Common leaks: globals, timers, listeners, closures
    'detached-dom',   // Detached DOM nodes
    'finding-leaks',  // Finding leaks in DevTools
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built,
  // and `content: () => import('./lessons')` with the first one.
  lessons: [],
};
