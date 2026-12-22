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
    { slug: 'call', title: 'call', es: 'es2015' },
    { slug: 'apply', title: 'apply (and spread today)', es: 'es2015' },
    { slug: 'bind', title: 'bind and bound functions', es: 'es2015' },
    { slug: 'method-borrowing', title: 'Borrowing methods', es: 'es2022' },
    { slug: 'partial-application', title: 'Partial application with bind', es: 'es2015' },
    { slug: 'bind-polyfill', title: 'Write your own bind', es: 'es2015' },
  ],
  content: () => import('./lessons'),
};
