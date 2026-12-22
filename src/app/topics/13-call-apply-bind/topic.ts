import { Topic } from '@core/models/topic.model';

export const callApplyBindTopic: Topic = {
  id: 13,
  slug: 'call-apply-bind',
  title: 'call, apply & bind',
  part: 'functions',
  level: 'core',
  outline: [
    'call', // call
    'apply', // apply (and spread today)
    'bind', // bind and bound functions
    'method-borrowing', // Borrowing methods
    'partial-application', // Partial application with bind
    'bind-polyfill', // Write your own bind
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built.
  lessons: [
    { slug: 'call', title: 'call' },
    { slug: 'apply', title: 'apply (and spread today)' },
    { slug: 'bind', title: 'bind and bound functions' },
    { slug: 'method-borrowing', title: 'Borrowing methods' },
    { slug: 'partial-application', title: 'Partial application with bind' },
    { slug: 'bind-polyfill', title: 'Write your own bind' },
  ],
  content: () => import('./lessons'),
};
