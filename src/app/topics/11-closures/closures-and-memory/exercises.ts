import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'tracker-summary',
    kind: 'predict',
    title: 'What does the closure still know?',
    level: 'easy',
    prompt: 'What does this code log?',
    starter: `function makeTracker() {
  let count = 0;
  const events = [];

  return {
    track(event) {
      count += 1;
      events.push(event);
    },
    summary: () => \`\${count} events, last: \${events[events.length - 1]}\`,
  };
}

const tracker = makeTracker();
tracker.track('login');
tracker.track('click');
console.log(tracker.summary());`,
    solution: `// count and events stay alive in the closure while tracker is reachable.
// Two events were tracked, the last one was 'click'.`,
    output: ['2 events, last: click'],
    hints: ['`makeTracker` has returned, but are `count` and `events` gone?'],
    explanation:
      'Both functions close over the same `count` and `events`, so they live as long as `tracker` does. That\u2019s the useful side of closures keeping memory alive.',
  },
  {
    id: 'limited-cache',
    kind: 'write',
    title: 'A cache with a size limit',
    level: 'hard',
    interview: true,
    prompt:
      'Write `createCache(limit)`. It returns `{ get(key), set(key, value), size() }`. When a `set` of a **new** key would go over `limit`, drop the oldest entry first. Setting an existing key updates it without growing the cache.',
    starter: `function createCache(limit) {
  const entries = new Map();

  return {
    get: (key) => entries.get(key),
    set: (key, value) => {
      entries.set(key, value);
    },
    size: () => entries.size,
  };
}
`,
    solution: `function createCache(limit) {
  const entries = new Map(); // a Map remembers insertion order: the first key is the oldest

  return {
    get: (key) => entries.get(key),
    set: (key, value) => {
      if (!entries.has(key) && entries.size >= limit) {
        const oldest = entries.keys().next().value;
        entries.delete(oldest);
      }
      entries.set(key, value);
    },
    size: () => entries.size,
  };
}
`,
    tests: `test('get returns what set stored', () => {
  const cache = createCache(2);
  cache.set('naruto', 'Hokage');
  expect(cache.get('naruto')).toBe('Hokage');
});
test('never grows past the limit', () => {
  const cache = createCache(2);
  cache.set('a', 1);
  cache.set('b', 2);
  cache.set('c', 3);
  expect(cache.size()).toBe(2);
});
test('drops the oldest entry first', () => {
  const cache = createCache(2);
  cache.set('a', 1);
  cache.set('b', 2);
  cache.set('c', 3);
  expect(cache.get('a')).toBeUndefined();
  expect(cache.get('b')).toBe(2);
  expect(cache.get('c')).toBe(3);
});
test('updating a key does not drop anything', () => {
  const cache = createCache(2);
  cache.set('a', 1);
  cache.set('b', 2);
  cache.set('a', 10);
  expect(cache.size()).toBe(2);
  expect(cache.get('a')).toBe(10);
  expect(cache.get('b')).toBe(2);
});
test('two caches are independent', () => {
  const one = createCache(1);
  const two = createCache(1);
  one.set('x', 1);
  expect(two.size()).toBe(0);
});`,
    hints: [
      'Before adding a **new** key, check `entries.size >= limit`.',
      'A `Map` keeps keys in insertion order, so `entries.keys().next().value` is the oldest key.',
      'Only drop when the key is new: `!entries.has(key) && entries.size >= limit`.',
    ],
    explanation:
      'The `Map` lives in the closure, so it would grow forever without a limit. Dropping the oldest key keeps memory bounded; a `Map`\u2019s insertion order tells you which key is oldest.',
  },
] satisfies Exercise[];
