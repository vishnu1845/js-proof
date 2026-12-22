import { Topic } from '@core/models/topic.model';

export const variablesAndScopeTopic: Topic = {
  id: 3,
  slug: 'variables-and-scope',
  title: 'Variables & Scope',
  part: 'start',
  level: 'basic',
  outline: [
    'let-const-var', // let, const and var · ES2015
    'const-is-not-immutable', // const is not immutable
    'block-function-global-scope', // Block, function and global scope
    'global-object', // The global object & globalThis · ES2020
    'shadowing', // Shadowing
    'hoisting', // Hoisting: what really moves
    'temporal-dead-zone', // The temporal dead zone (TDZ) · ES2015
    'naming-and-style', // Naming and declaring well
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built.
  lessons: [
    { slug: 'let-const-var', title: 'let, const and var', es: 'es2015' },
    { slug: 'const-is-not-immutable', title: 'const is not immutable', es: 'es2015' },
    {
      slug: 'block-function-global-scope',
      title: 'Block, function and global scope',
      es: 'es2015',
    },
    { slug: 'global-object', title: 'The global object & globalThis', es: 'es2020' },
    { slug: 'shadowing', title: 'Shadowing', es: 'es2015' },
    { slug: 'hoisting', title: 'Hoisting: what really moves', es: 'es2015' },
    { slug: 'temporal-dead-zone', title: 'The temporal dead zone (TDZ)', es: 'es2015' },
    { slug: 'naming-and-style', title: 'Naming and declaring well', es: 'es2015' },
  ],
  content: () => import('./lessons'),
};
