import { Topic } from '@core/models/topic.model';

export const fetchAndAbortTopic: Topic = {
  id: 37,
  slug: 'fetch-and-abort',
  title: 'fetch, AbortController & Networking',
  part: 'async',
  level: 'core',
  outline: [
    'fetch-basics', // fetch basics · Web API
    'response-ok', // 404 doesn't reject: checking response.ok
    'sending-data', // POST, headers and JSON bodies
    'abort-controller', // AbortController & AbortSignal.timeout · Web API
    'race-conditions', // Race conditions in search boxes
    'retries-and-backoff', // Retries with exponential backoff
    'cors-basics', // CORS in plain words
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built.
  lessons: [
    { slug: 'fetch-basics', title: 'fetch basics' },
    { slug: 'response-ok', title: "404 doesn't reject: checking response.ok" },
    { slug: 'sending-data', title: 'POST, headers and JSON bodies' },
    { slug: 'abort-controller', title: 'AbortController and AbortSignal.timeout' },
    { slug: 'race-conditions', title: 'Race conditions in search boxes' },
    { slug: 'retries-and-backoff', title: 'Retries with exponential backoff' },
    { slug: 'cors-basics', title: 'CORS in plain words' },
  ],
  content: () => import('./lessons'),
};
