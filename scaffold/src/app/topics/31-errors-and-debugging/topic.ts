import { Topic } from '@core/models/topic.model';

export const errorsAndDebuggingTopic: Topic = {
  id: 31,
  slug: 'errors-and-debugging',
  title: 'Errors & Debugging',
  part: 'errors',
  level: 'core',
  outline: [
    'try-catch-finally',      // try, catch, finally
    'optional-catch-binding', // Optional catch binding · ES2019
    'built-in-errors',        // Built-in error types
    'throwing',               // throw: what you can throw and what you should
    'custom-errors',          // Custom error classes
    'error-cause',            // Error cause: wrapping errors · ES2022
    'aggregate-error',        // AggregateError · ES2021
    'error-is-error',         // Error.isError · ES2026
    'stack-traces',           // Reading stack traces
    'console-power',          // console beyond log: table, group, time, assert
    'devtools-debugging',     // Breakpoints, debugger and stepping
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built,
  // and `content: () => import('./lessons')` with the first one.
  lessons: [],
};
