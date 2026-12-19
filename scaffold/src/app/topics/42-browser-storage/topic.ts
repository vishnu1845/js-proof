import { Topic } from '@core/models/topic.model';

export const browserStorageTopic: Topic = {
  id: 42,
  slug: 'browser-storage',
  title: 'Browser Storage',
  part: 'browser',
  level: 'core',
  outline: [
    'local-and-session-storage', // localStorage vs sessionStorage · Web API
    'storing-objects',           // Storing objects safely
    'storage-event',             // The storage event across tabs
    'cookies',                   // Cookies & their attributes
    'indexeddb',                 // IndexedDB basics
    'what-to-store-where',       // Where to keep what (tokens included)
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built,
  // and `content: () => import('./lessons')` with the first one.
  lessons: [],
};
