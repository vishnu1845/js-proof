import { Topic } from '@core/models/topic.model';

export const observersAndWorkersTopic: Topic = {
  id: 43,
  slug: 'observers-and-workers',
  title: 'Observers & Workers',
  part: 'browser',
  level: 'advanced',
  outline: [
    'intersection-observer',         // IntersectionObserver & lazy loading · Web API
    'mutation-observer',             // MutationObserver · Web API
    'resize-observer',               // ResizeObserver · Web API
    'web-workers',                   // Web Workers · Web API
    'structured-clone-and-messages', // postMessage & structured clone
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built,
  // and `content: () => import('./lessons')` with the first one.
  lessons: [],
};
