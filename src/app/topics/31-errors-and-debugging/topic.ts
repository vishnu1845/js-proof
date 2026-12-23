import { Topic } from '@core/models/topic.model';

export const errorsAndDebuggingTopic: Topic = {
  id: 31,
  slug: 'errors-and-debugging',
  title: 'Errors & Debugging',
  part: 'errors',
  level: 'core',
  outline: [
    'try-catch-finally', // try, catch, finally
    'optional-catch-binding', // Optional catch binding · ES2019
    'built-in-errors', // Built-in error types
    'throwing', // throw: what you can throw and what you should
    'custom-errors', // Custom error classes
    'error-cause', // Error cause: wrapping errors · ES2022
    'aggregate-error', // AggregateError · ES2021
    'error-is-error', // Error.isError · ES2026
    'stack-traces', // Reading stack traces
    'console-power', // console beyond log: table, group, time, assert
    'devtools-debugging', // Breakpoints, debugger and stepping
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built.
  lessons: [
    { slug: 'try-catch-finally', title: 'try, catch, finally' },
    { slug: 'optional-catch-binding', title: 'Optional catch binding', es: 'es2019' },
    { slug: 'built-in-errors', title: 'Built-in error types' },
    { slug: 'throwing', title: 'throw: what you can throw and what you should' },
    { slug: 'custom-errors', title: 'Custom error classes' },
    { slug: 'error-cause', title: 'Error cause: wrapping errors', es: 'es2022' },
    { slug: 'aggregate-error', title: 'AggregateError', es: 'es2021' },
    { slug: 'error-is-error', title: 'Error.isError', es: 'es2026' },
    { slug: 'stack-traces', title: 'Reading stack traces' },
    { slug: 'console-power', title: 'console beyond log' },
    { slug: 'devtools-debugging', title: 'Breakpoints, debugger and stepping' },
  ],
  content: () => import('./lessons'),
};
