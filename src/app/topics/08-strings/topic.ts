import { Topic } from '@core/models/topic.model';

export const stringsTopic: Topic = {
  id: 8,
  slug: 'strings',
  title: 'Strings & Unicode',
  part: 'start',
  level: 'core',
  outline: [
    'string-basics', // Quotes, escapes and immutability
    'template-literals', // Template literals · ES2015
    'tagged-templates', // Tagged templates & String.raw · ES2015
    'searching-strings', // includes, startsWith, indexOf · ES2015
    'slicing-strings', // slice vs substring vs at() · ES2022
    'changing-strings', // padStart, trim*, replaceAll, split/join · ES2021
    'comparing-strings', // Comparing & sorting: localeCompare
    'unicode-and-length', // Unicode: code units, code points, emoji length
    'well-formed-strings', // isWellFormed & toWellFormed · ES2024
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built.
  lessons: [
    { slug: 'string-basics', title: 'Quotes, escapes and immutability', es: 'es2015' },
    { slug: 'template-literals', title: 'Template literals', es: 'es2015' },
    { slug: 'tagged-templates', title: 'Tagged templates & String.raw', es: 'es2021' },
    { slug: 'searching-strings', title: 'includes, startsWith, indexOf', es: 'es2015' },
    { slug: 'slicing-strings', title: 'slice vs substring vs at()', es: 'es2022' },
    { slug: 'changing-strings', title: 'padStart, trim*, replaceAll, split/join', es: 'es2021' },
    { slug: 'comparing-strings', title: 'Comparing & sorting: localeCompare', es: 'es2015' },
    {
      slug: 'unicode-and-length',
      title: 'Unicode: code units, code points, emoji length',
      es: 'es2023',
    },
    { slug: 'well-formed-strings', title: 'isWellFormed & toWellFormed', es: 'es2024' },
  ],
  content: () => import('./lessons'),
};
