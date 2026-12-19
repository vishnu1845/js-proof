import { Topic } from '@core/models/topic.model';

export const whatsNewTopic: Topic = {
  id: 48,
  slug: 'whats-new',
  title: 'What\'s New: ES2015 → ES2027',
  part: 'interview',
  level: 'core',
  outline: [
    'es2015',                    // ES2015: the big one · ES2015
    'es2016-to-es2019',          // ES2016 → ES2019 · ES2019
    'es2020-to-es2022',          // ES2020 → ES2022 · ES2022
    'es2023-to-es2025',          // ES2023 → ES2025 · ES2025
    'es2026',                    // ES2026: upsert, Math.sumPrecise, Error.isError… · ES2026
    'using-declarations',        // ES2027: using & await using · ES2027
    'es2027-iterators-and-more', // ES2027: Temporal, Iterator.zip, chunking · ES2027
    'proposals-to-watch',        // Stage 3 proposals to watch
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built,
  // and `content: () => import('./lessons')` with the first one.
  lessons: [],
};
