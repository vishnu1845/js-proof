import { Topic } from '@core/models/topic.model';

export const pageLifecycleTopic: Topic = {
  id: 44,
  slug: 'page-lifecycle',
  title: 'Page Loading & Rendering',
  part: 'browser',
  level: 'core',
  outline: [
    'script-loading', // Scripts: async, defer and type="module" · Web API
    'dom-content-loaded', // DOMContentLoaded vs load
    'critical-rendering-path', // The critical rendering path
    'long-tasks', // Long tasks & keeping the page responsive
    'visibility-and-unload', // visibilitychange & pagehide
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built.
  lessons: [
    { slug: 'script-loading', title: 'Scripts: async, defer and type="module"' },
    { slug: 'dom-content-loaded', title: 'DOMContentLoaded vs load' },
    { slug: 'critical-rendering-path', title: 'The critical rendering path' },
    { slug: 'long-tasks', title: 'Long tasks and keeping the page responsive' },
    { slug: 'visibility-and-unload', title: 'visibilitychange and pagehide' },
  ],
  content: () => import('./lessons'),
};
