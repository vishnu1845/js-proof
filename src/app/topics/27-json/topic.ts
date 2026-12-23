import { Topic } from '@core/models/topic.model';

export const jsonTopic: Topic = {
  id: 27,
  slug: 'json',
  title: 'JSON',
  part: 'data',
  level: 'core',
  outline: [
    'json-format', // JSON is a text format, not an object
    'stringify', // JSON.stringify: what gets dropped · ES5
    'replacer-and-space', // Replacer, space and toJSON
    'parse-and-reviver', // JSON.parse and revivers
    'json-edge-cases', // BigInt, cycles, Dates and NaN
    'json-source-text', // Reviver source text & JSON.rawJSON · ES2026
    'json-modules', // Importing JSON modules · ES2025
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built.
  lessons: [
    { slug: 'json-format', title: 'JSON is a text format, not an object' },
    { slug: 'stringify', title: 'JSON.stringify: what gets dropped' },
    { slug: 'replacer-and-space', title: 'Replacer, space and toJSON' },
    { slug: 'parse-and-reviver', title: 'JSON.parse and revivers' },
    { slug: 'json-edge-cases', title: 'BigInt, cycles, dates and big numbers' },
    { slug: 'json-source-text', title: 'Source text and JSON.rawJSON', es: 'es2026' },
    { slug: 'json-modules', title: 'Importing JSON modules', es: 'es2025' },
  ],
  content: () => import('./lessons'),
};
