import { Topic } from '@core/models/topic.model';

export const modulesTopic: Topic = {
  id: 38,
  slug: 'modules',
  title: 'Modules',
  part: 'modules',
  level: 'core',
  outline: [
    'why-modules',       // Why modules
    'named-and-default', // Named vs default exports · ES2015
    'live-bindings',     // Imports are live bindings
    'module-scope',      // Module scope, strict mode and this
    'dynamic-import',    // Dynamic import() · ES2020
    'import-meta',       // import.meta · ES2020
    'import-attributes', // Import attributes · ES2025
    'esm-vs-commonjs',   // ESM vs CommonJS · Node
    'circular-imports',  // Circular imports
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built,
  // and `content: () => import('./lessons')` with the first one.
  lessons: [],
};
