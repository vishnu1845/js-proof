import { Topic } from '@core/models/topic.model';

export const observersAndWorkersTopic: Topic = {
  id: 43,
  slug: 'observers-and-workers',
  title: 'Observers & Workers',
  part: 'browser',
  level: 'advanced',
  outline: [
    'intersection-observer', // IntersectionObserver & lazy loading · Web API
    'mutation-observer', // MutationObserver · Web API
    'resize-observer', // ResizeObserver · Web API
    'web-workers', // Web Workers · Web API
    'structured-clone-and-messages', // postMessage & structured clone
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built.
  lessons: [
    { slug: 'intersection-observer', title: 'IntersectionObserver and lazy loading' },
    { slug: 'mutation-observer', title: 'MutationObserver' },
    { slug: 'resize-observer', title: 'ResizeObserver' },
    { slug: 'web-workers', title: 'Web Workers' },
    { slug: 'structured-clone-and-messages', title: 'postMessage and structured clone' },
  ],
  content: () => import('./lessons'),
};
