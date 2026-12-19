import { Topic } from '@core/models/topic.model';

export const callbacksAndTimersTopic: Topic = {
  id: 33,
  slug: 'callbacks-and-timers',
  title: 'Callbacks & Timers',
  part: 'async',
  level: 'core',
  outline: [
    'sync-vs-async-callbacks', // Sync vs async callbacks
    'callback-hell',           // Callback hell & inversion of control
    'error-first-callbacks',   // Error-first callbacks · Node
    'set-timeout',             // setTimeout: minimum delay and clamping · Web API
    'set-interval',            // setInterval vs recursive setTimeout · Web API
    'debounce',                // Debounce
    'throttle',                // Throttle
    'request-animation-frame', // requestAnimationFrame · Web API
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built,
  // and `content: () => import('./lessons')` with the first one.
  lessons: [],
};
