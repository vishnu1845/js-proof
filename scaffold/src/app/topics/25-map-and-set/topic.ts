import { Topic } from '@core/models/topic.model';

export const mapAndSetTopic: Topic = {
  id: 25,
  slug: 'map-and-set',
  title: 'Map, Set & Weak Collections',
  part: 'data',
  level: 'core',
  outline: [
    'map',                      // Map vs plain objects · ES2015
    'set',                      // Set · ES2015
    'set-methods',              // union, intersection, difference… · ES2025
    'map-upsert',               // getOrInsert & getOrInsertComputed · ES2026
    'weakmap-and-weakset',      // WeakMap and WeakSet · ES2015
    'weakref-and-finalization', // WeakRef & FinalizationRegistry · ES2021
    'choosing-a-collection',    // Which collection when
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built,
  // and `content: () => import('./lessons')` with the first one.
  lessons: [],
};
