import { TopicContent } from '@core/models/topic.model';

// Topic 39 · Tooling & Runtimes: the heavy part of each finished lesson.
export default {
  'npm-and-package-json': {
    notes: () => import('./npm-and-package-json/notes.md'),
    exercises: () => import('./npm-and-package-json/exercises'),
    mdn: 'https://docs.npmjs.com/cli/v11/configuring-npm/package-json',
  },
  bundlers: {
    notes: () => import('./bundlers/notes.md'),
    exercises: () => import('./bundlers/exercises'),
    mdn: 'https://vite.dev/guide/why.html',
  },
  'transpilers-and-polyfills': {
    notes: () => import('./transpilers-and-polyfills/notes.md'),
    exercises: () => import('./transpilers-and-polyfills/exercises'),
    mdn: 'https://babeljs.io/docs/',
  },
  'lint-and-format': {
    notes: () => import('./lint-and-format/notes.md'),
    exercises: () => import('./lint-and-format/exercises'),
    mdn: 'https://eslint.org/docs/latest/use/getting-started',
  },
  'node-vs-browser': {
    notes: () => import('./node-vs-browser/notes.md'),
    exercises: () => import('./node-vs-browser/exercises'),
    mdn: 'https://nodejs.org/learn/getting-started/differences-between-nodejs-and-the-browser',
  },
  'typescript-in-one-page': {
    notes: () => import('./typescript-in-one-page/notes.md'),
    exercises: () => import('./typescript-in-one-page/exercises'),
    mdn: 'https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html',
  },
} satisfies TopicContent;
