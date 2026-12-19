import { Topic } from '@core/models/topic.model';

export const jsonTopic: Topic = {
  id: 27,
  slug: 'json',
  title: 'JSON',
  part: 'data',
  level: 'core',
  outline: [
    'json-format',        // JSON is a text format, not an object
    'stringify',          // JSON.stringify: what gets dropped · ES5
    'replacer-and-space', // Replacer, space and toJSON
    'parse-and-reviver',  // JSON.parse and revivers
    'json-edge-cases',    // BigInt, cycles, Dates and NaN
    'json-source-text',   // Reviver source text & JSON.rawJSON · ES2026
    'json-modules',       // Importing JSON modules · ES2025
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built,
  // and `content: () => import('./lessons')` with the first one.
  lessons: [],
};
