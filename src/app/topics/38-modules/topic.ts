import { Topic } from '@core/models/topic.model';

export const modulesTopic: Topic = {
  id: 38,
  slug: 'modules',
  title: 'Modules',
  part: 'modules',
  level: 'core',
  outline: [
    'why-modules', // Why modules
    'named-and-default', // Named vs default exports · ES2015
    'live-bindings', // Imports are live bindings
    'module-scope', // Module scope, strict mode and this
    'dynamic-import', // Dynamic import() · ES2020
    'import-meta', // import.meta · ES2020
    'import-attributes', // Import attributes · ES2025
    'esm-vs-commonjs', // ESM vs CommonJS · Node
    'circular-imports', // Circular imports
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built.
  lessons: [
    { slug: 'why-modules', title: 'Why modules' },
    { slug: 'named-and-default', title: 'Named vs default exports', es: 'es2015' },
    { slug: 'live-bindings', title: 'Imports are live bindings', es: 'es2015' },
    { slug: 'module-scope', title: 'Module scope, strict mode and this', es: 'es2015' },
    { slug: 'dynamic-import', title: 'Dynamic import()', es: 'es2020' },
    { slug: 'import-meta', title: 'import.meta', es: 'es2020' },
    { slug: 'import-attributes', title: 'Import attributes', es: 'es2025' },
    { slug: 'esm-vs-commonjs', title: 'ESM vs CommonJS' },
    { slug: 'circular-imports', title: 'Circular imports' },
  ],
  content: () => import('./lessons'),
};
