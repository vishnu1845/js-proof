import { Topic } from '@core/models/topic.model';

export const mapAndSetTopic: Topic = {
  id: 25,
  slug: 'map-and-set',
  title: 'Map, Set & Weak Collections',
  part: 'data',
  level: 'core',
  outline: [
    'map', // Map vs plain objects · ES2015
    'set', // Set · ES2015
    'set-methods', // union, intersection, difference… · ES2025
    'map-upsert', // getOrInsert & getOrInsertComputed · ES2026
    'weakmap-and-weakset', // WeakMap and WeakSet · ES2015
    'weakref-and-finalization', // WeakRef & FinalizationRegistry · ES2021
    'choosing-a-collection', // Which collection when
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built.
  lessons: [
    { slug: 'map', title: 'Map vs plain objects', es: 'es2015' },
    { slug: 'set', title: 'Set', es: 'es2015' },
    { slug: 'set-methods', title: 'union, intersection, difference', es: 'es2025' },
    { slug: 'map-upsert', title: 'getOrInsert and getOrInsertComputed', es: 'es2026' },
    { slug: 'weakmap-and-weakset', title: 'WeakMap and WeakSet', es: 'es2015' },
    { slug: 'weakref-and-finalization', title: 'WeakRef and FinalizationRegistry', es: 'es2021' },
    { slug: 'choosing-a-collection', title: 'Which collection when' },
  ],
  content: () => import('./lessons'),
};
