import { Topic } from '@core/models/topic.model';

export const machineCodingTopic: Topic = {
  id: 51,
  slug: 'machine-coding',
  title: 'Machine Coding & Problem Solving',
  part: 'interview',
  level: 'advanced',
  outline: [
    'event-emitter',   // EventEmitter (on, off, once, emit)
    'lru-cache',       // LRU cache with Map
    'retry-and-pool',  // retry with backoff & promise pool
    'curry-and-pipe',  // Infinite curry & pipe
    'string-problems', // String problems: anagram, palindrome, compress
    'array-problems',  // Array problems: two-sum, rotate, merge intervals
    'object-problems', // Object problems: flatten, get by path, diff
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built,
  // and `content: () => import('./lessons')` with the first one.
  lessons: [],
};
