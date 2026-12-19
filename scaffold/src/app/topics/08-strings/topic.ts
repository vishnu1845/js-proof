import { Topic } from '@core/models/topic.model';

export const stringsTopic: Topic = {
  id: 8,
  slug: 'strings',
  title: 'Strings & Unicode',
  part: 'start',
  level: 'core',
  outline: [
    'string-basics',       // Quotes, escapes and immutability
    'template-literals',   // Template literals · ES2015
    'tagged-templates',    // Tagged templates & String.raw · ES2015
    'searching-strings',   // includes, startsWith, indexOf · ES2015
    'slicing-strings',     // slice vs substring vs at() · ES2022
    'changing-strings',    // padStart, trim*, replaceAll, split/join · ES2021
    'comparing-strings',   // Comparing & sorting: localeCompare
    'unicode-and-length',  // Unicode: code units, code points, emoji length
    'well-formed-strings', // isWellFormed & toWellFormed · ES2024
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built,
  // and `content: () => import('./lessons')` with the first one.
  lessons: [],
};
