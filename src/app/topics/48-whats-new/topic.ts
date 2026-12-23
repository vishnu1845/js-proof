import { Topic } from '@core/models/topic.model';

export const whatsNewTopic: Topic = {
  id: 48,
  slug: 'whats-new',
  title: "What's New: ES2015 → ES2027",
  part: 'interview',
  level: 'core',
  outline: [
    'es2015', // ES2015: the big one · ES2015
    'es2016-to-es2019', // ES2016 → ES2019 · ES2019
    'es2020-to-es2022', // ES2020 → ES2022 · ES2022
    'es2023-to-es2025', // ES2023 → ES2025 · ES2025
    'es2026', // ES2026: upsert, Math.sumPrecise, Error.isError… · ES2026
    'using-declarations', // ES2027: using & await using · ES2027
    'es2027-iterators-and-more', // ES2027: Temporal, Iterator.zip, chunking · ES2027
    'proposals-to-watch', // Stage 3 proposals to watch
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built.
  lessons: [
    { slug: 'es2015', title: 'ES2015: the big one', es: 'es2015' },
    { slug: 'es2016-to-es2019', title: 'ES2016 → ES2019', es: 'es2019' },
    { slug: 'es2020-to-es2022', title: 'ES2020 → ES2022', es: 'es2022' },
    { slug: 'es2023-to-es2025', title: 'ES2023 → ES2025', es: 'es2025' },
    {
      slug: 'es2026',
      title: 'ES2026: upsert, Math.sumPrecise, Error.isError and more',
      es: 'es2026',
    },
    { slug: 'using-declarations', title: 'ES2027: using and await using', es: 'es2027' },
    {
      slug: 'es2027-iterators-and-more',
      title: 'ES2027: Temporal, Iterator.zip, chunking',
      es: 'es2027',
    },
    { slug: 'proposals-to-watch', title: 'Stage 3 proposals to watch' },
  ],
  content: () => import('./lessons'),
};
