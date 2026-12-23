import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'bounded-cache',
    kind: 'write',
    title: 'A cache that forgets',
    level: 'medium',
    interview: true,
    prompt:
      'Write `createCache(max)` with `get(key)`, `set(key, value)` and `size`. At most `max` entries. When it’s full, the entry that wasn’t used for the longest time is removed (**LRU**, least recently used). Both `get` and `set` count as "used". A missing key gives `undefined`.',
    starter: `function createCache(max) {
  const map = new Map();
  return {
    get: (key) => map.get(key),
    set: (key, value) => { map.set(key, value); },
    get size() { return map.size; },
  };
}
`,
    solution: `function createCache(max) {
  const map = new Map(); // a Map keeps the order: the oldest entry comes first

  const touch = (key, value) => {
    map.delete(key);
    map.set(key, value); // now it's the newest
  };

  return {
    get(key) {
      if (!map.has(key)) return undefined;
      const value = map.get(key);
      touch(key, value);
      return value;
    },
    set(key, value) {
      touch(key, value);
      if (map.size > max) map.delete(map.keys().next().value);
    },
    get size() {
      return map.size;
    },
  };
}
`,
    tests: `test('removes the oldest', () => {
  const cache = createCache(2);
  cache.set('a', 1);
  cache.set('b', 2);
  cache.set('c', 3);
  expect([cache.get('a'), cache.get('b'), cache.get('c')]).toEqual([undefined, 2, 3]);
  expect(cache.size).toBe(2);
});
test('get makes it new again', () => {
  const cache = createCache(2);
  cache.set('a', 1);
  cache.set('b', 2);
  cache.get('a');
  cache.set('c', 3);
  expect(cache.get('a')).toBe(1);
  expect(cache.get('b')).toBe(undefined);
});
test('set makes it new again, without growing', () => {
  const cache = createCache(2);
  cache.set('a', 1);
  cache.set('b', 2);
  cache.set('a', 10);
  cache.set('c', 3);
  expect(cache.get('a')).toBe(10);
  expect(cache.size).toBe(2);
});`,
    hints: [
      'A `Map` remembers the order in which keys were added.',
      'To make an entry the newest: delete it and set it again.',
      'The oldest key: `map.keys().next().value`.',
    ],
    explanation:
      'The LRU cache is a famous interview question. In other languages you need a linked list. In JavaScript the order of the `Map` does the work.',
  },
] satisfies Exercise[];
