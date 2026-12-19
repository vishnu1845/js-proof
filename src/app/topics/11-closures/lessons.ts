import { TopicContent } from '@core/models/topic.model';

// Topic 11 · Scope Chain & Closures: the heavy part of each finished lesson.
export default {
  'what-is-a-closure': {
    notes: () => import('./what-is-a-closure/notes.md'),
    exercises: () => import('./what-is-a-closure/exercises'),
    mdn: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures',
  },
} satisfies TopicContent;
