import { Topic } from '@core/models/topic.model';

export const toolingAndRuntimesTopic: Topic = {
  id: 39,
  slug: 'tooling-and-runtimes',
  title: 'Tooling & Runtimes',
  part: 'modules',
  level: 'core',
  outline: [
    'npm-and-package-json',      // npm & package.json
    'bundlers',                  // Bundlers & tree shaking
    'transpilers-and-polyfills', // Transpilers vs polyfills
    'lint-and-format',           // ESLint & Prettier
    'node-vs-browser',           // Node vs browser: globals and APIs · Node
    'typescript-in-one-page',    // Where TypeScript fits
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built,
  // and `content: () => import('./lessons')` with the first one.
  lessons: [],
};
