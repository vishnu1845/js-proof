import { Topic } from '@core/models/topic.model';

export const performanceTopic: Topic = {
  id: 46,
  slug: 'performance',
  title: 'Performance',
  part: 'internals',
  level: 'advanced',
  outline: [
    'measuring', // Measure first: performance.now & marks · Web API
    'big-o-for-js', // Big-O for everyday JS
    'hidden-classes', // Engines: hidden classes & inline caches
    'avoiding-work', // Memoize, debounce, delegate
    'lazy-loading-code', // Lazy loading code with import()
    'offloading-work', // Offloading work: workers and yielding
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built.
  lessons: [
    { slug: 'measuring', title: 'Measure first: performance.now and marks' },
    { slug: 'big-o-for-js', title: 'Big-O for everyday JS' },
    { slug: 'hidden-classes', title: 'Engines: hidden classes and inline caches' },
    { slug: 'avoiding-work', title: 'Memoize, debounce, delegate' },
    { slug: 'lazy-loading-code', title: 'Lazy loading code with import()' },
    { slug: 'offloading-work', title: 'Offloading work: workers and yielding' },
  ],
  content: () => import('./lessons'),
};
