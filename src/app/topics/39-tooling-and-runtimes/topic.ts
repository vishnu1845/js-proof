import { Topic } from '@core/models/topic.model';

export const toolingAndRuntimesTopic: Topic = {
  id: 39,
  slug: 'tooling-and-runtimes',
  title: 'Tooling & Runtimes',
  part: 'modules',
  level: 'core',
  outline: [
    'npm-and-package-json', // npm & package.json
    'bundlers', // Bundlers & tree shaking
    'transpilers-and-polyfills', // Transpilers vs polyfills
    'lint-and-format', // ESLint & Prettier
    'node-vs-browser', // Node vs browser: globals and APIs · Node
    'typescript-in-one-page', // Where TypeScript fits
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built.
  lessons: [
    { slug: 'npm-and-package-json', title: 'npm and package.json' },
    { slug: 'bundlers', title: 'Bundlers and tree shaking' },
    { slug: 'transpilers-and-polyfills', title: 'Transpilers vs polyfills' },
    { slug: 'lint-and-format', title: 'ESLint and Prettier' },
    { slug: 'node-vs-browser', title: 'Node vs browser: globals and APIs' },
    { slug: 'typescript-in-one-page', title: 'Where TypeScript fits' },
  ],
  content: () => import('./lessons'),
};
