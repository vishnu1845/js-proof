import { Topic } from '@core/models/topic.model';

export const browserStorageTopic: Topic = {
  id: 42,
  slug: 'browser-storage',
  title: 'Browser Storage',
  part: 'browser',
  level: 'core',
  outline: [
    'local-and-session-storage', // localStorage vs sessionStorage · Web API
    'storing-objects', // Storing objects safely
    'storage-event', // The storage event across tabs
    'cookies', // Cookies & their attributes
    'indexeddb', // IndexedDB basics
    'what-to-store-where', // Where to keep what (tokens included)
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built.
  lessons: [
    { slug: 'local-and-session-storage', title: 'localStorage vs sessionStorage' },
    { slug: 'storing-objects', title: 'Storing objects safely' },
    { slug: 'storage-event', title: 'The storage event across tabs' },
    { slug: 'cookies', title: 'Cookies and their attributes' },
    { slug: 'indexeddb', title: 'IndexedDB basics' },
    { slug: 'what-to-store-where', title: 'Where to keep what (tokens included)' },
  ],
  content: () => import('./lessons'),
};
