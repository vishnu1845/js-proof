import { Topic } from '@core/models/topic.model';

export const polyfillsTopic: Topic = {
  id: 50,
  slug: 'polyfills',
  title: 'Polyfills',
  part: 'interview',
  level: 'advanced',
  outline: [
    'array-polyfills',    // map, filter, reduce, forEach, flat
    'function-polyfills', // call, apply, bind
    'object-polyfills',   // Object.create, new, instanceof, Object.assign
    'promise-polyfills',  // Promise.all, allSettled, any, race
    'timing-utilities',   // debounce, throttle, once, memoize
    'deep-utilities',     // deepClone, deepEqual, flattenObject
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built,
  // and `content: () => import('./lessons')` with the first one.
  lessons: [],
};
