import { Topic } from '@core/models/topic.model';

export const pageLifecycleTopic: Topic = {
  id: 44,
  slug: 'page-lifecycle',
  title: 'Page Loading & Rendering',
  part: 'browser',
  level: 'core',
  outline: [
    'script-loading',          // Scripts: async, defer and type="module" · Web API
    'dom-content-loaded',      // DOMContentLoaded vs load
    'critical-rendering-path', // The critical rendering path
    'long-tasks',              // Long tasks & keeping the page responsive
    'visibility-and-unload',   // visibilitychange & pagehide
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built,
  // and `content: () => import('./lessons')` with the first one.
  lessons: [],
};
