import { Topic } from '@core/models/topic.model';

export const variablesAndScopeTopic: Topic = {
  id: 3,
  slug: 'variables-and-scope',
  title: 'Variables & Scope',
  part: 'start',
  level: 'basic',
  outline: [
    'let-const-var',               // let, const and var · ES2015
    'const-is-not-immutable',      // const is not immutable
    'block-function-global-scope', // Block, function and global scope
    'global-object',               // The global object & globalThis · ES2020
    'shadowing',                   // Shadowing
    'hoisting',                    // Hoisting: what really moves
    'temporal-dead-zone',          // The temporal dead zone (TDZ) · ES2015
    'naming-and-style',            // Naming and declaring well
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built,
  // and `content: () => import('./lessons')` with the first one.
  lessons: [],
};
