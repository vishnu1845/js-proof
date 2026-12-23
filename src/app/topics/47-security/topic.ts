import { Topic } from '@core/models/topic.model';

export const securityTopic: Topic = {
  id: 47,
  slug: 'security',
  title: 'Security',
  part: 'internals',
  level: 'advanced',
  outline: [
    'xss', // XSS and safe DOM updates
    'eval-and-new-function', // eval & new Function
    'prototype-pollution', // Prototype pollution
    'csp', // Content Security Policy in short
    'tokens-and-storage', // Storing tokens safely
    'regex-dos', // Regex denial of service
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built.
  lessons: [
    { slug: 'xss', title: 'XSS and safe DOM updates' },
    { slug: 'eval-and-new-function', title: 'eval and new Function' },
    { slug: 'prototype-pollution', title: 'Prototype pollution' },
    { slug: 'csp', title: 'Content Security Policy in short' },
    { slug: 'tokens-and-storage', title: 'Storing tokens safely' },
    { slug: 'regex-dos', title: 'Regex denial of service' },
  ],
  content: () => import('./lessons'),
};
