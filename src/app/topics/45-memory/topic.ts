import { Topic } from '@core/models/topic.model';

export const memoryTopic: Topic = {
  id: 45,
  slug: 'memory',
  title: 'Memory & Garbage Collection',
  part: 'internals',
  level: 'advanced',
  outline: [
    'stack-and-heap', // Stack vs heap
    'reachability', // Reachability
    'mark-and-sweep', // Mark and sweep
    'common-leaks', // Common leaks: globals, timers, listeners, closures
    'detached-dom', // Detached DOM nodes
    'finding-leaks', // Finding leaks in DevTools
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built.
  lessons: [
    { slug: 'stack-and-heap', title: 'Stack vs heap' },
    { slug: 'reachability', title: 'Reachability' },
    { slug: 'mark-and-sweep', title: 'Mark and sweep' },
    { slug: 'common-leaks', title: 'Common leaks: globals, timers, listeners, closures' },
    { slug: 'detached-dom', title: 'Detached DOM nodes' },
    { slug: 'finding-leaks', title: 'Finding leaks in DevTools' },
  ],
  content: () => import('./lessons'),
};
