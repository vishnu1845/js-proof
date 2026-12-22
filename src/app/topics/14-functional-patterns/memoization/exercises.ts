import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'memoize-with-key',
    kind: 'write',
    title: 'memoize with a cache key function',
    level: 'hard',
    interview: true,
    prompt:
      'Write `memoize(fn, keyFn)` that caches results by the key `keyFn(...args)` returns. If `keyFn` isn\u2019t given, use `JSON.stringify(args)`. The memoized function must pass all arguments to `fn`, and expose its `Map` as a `cache` property.',
    starter: `function memoize(fn, keyFn) {
  const cache = new Map();
  const memoized = (arg) => {
    if (!cache.has(arg)) cache.set(arg, fn(arg));
    return cache.get(arg);
  };
  memoized.cache = cache;
  return memoized;
}
`,
    solution: `function memoize(fn, keyFn = (...args) => JSON.stringify(args)) {
  const cache = new Map();
  const memoized = (...args) => {
    const key = keyFn(...args);
    if (!cache.has(key)) cache.set(key, fn(...args)); // compute once per key
    return cache.get(key);
  };
  memoized.cache = cache;
  return memoized;
}
`,
    tests: `test('caches by all arguments', () => {
  let calls = 0;
  const add = memoize((a, b) => {
    calls++;
    return a + b;
  });
  expect(add(1, 2)).toBe(3);
  expect(add(1, 2)).toBe(3);
  expect(add(2, 1)).toBe(3);
  expect(calls).toBe(2);
  expect(add.cache.size).toBe(2);
});
test('a custom key function', () => {
  let calls = 0;
  const rankOf = memoize(
    (ninja) => {
      calls++;
      return ninja.rank.toUpperCase();
    },
    (ninja) => ninja.id,
  );
  expect(rankOf({ id: 1, rank: 'jonin' })).toBe('JONIN');
  expect(rankOf({ id: 1, rank: 'jonin' })).toBe('JONIN');
  expect(calls).toBe(1);
});
test('caches falsy results too', () => {
  let calls = 0;
  const isZero = memoize((n) => {
    calls++;
    return n === 0 ? 0 : false;
  });
  isZero(0);
  isZero(0);
  isZero(5);
  isZero(5);
  expect(calls).toBe(2);
});`,
    hints: [
      'Give `keyFn` a default parameter: `(...args) => JSON.stringify(args)`.',
      'Use `cache.has(key)`, not `cache.get(key)`, so falsy results are cached too.',
      'Call `fn(...args)` with every argument.',
    ],
    explanation:
      'The key function decides when two calls count as "the same". Checking `has` instead of a truthy `get` caches results like `0` and `false` correctly, and exposing the `Map` makes the cache observable.',
  },
  {
    id: 'object-key-miss',
    kind: 'predict',
    title: 'Why the cache misses',
    level: 'medium',
    prompt: 'What does this code log?',
    starter: `let calls = 0;
const cache = new Map();
function power(ninja) {
  if (!cache.has(ninja)) {
    calls++;
    cache.set(ninja, ninja.level * 100);
  }
  return cache.get(ninja);
}

const lee = { level: 90 };
power(lee);
power(lee);
power({ level: 90 });
power({ level: 90 });

console.log(calls, cache.size);

lee.level = 1;
console.log(power(lee));`,
    solution: `// Map keys compare objects by reference: lee hits the cache the second time,
// but each new { level: 90 } literal is a different object: two more misses.
// After mutating lee, the cache still returns the old result: stale data.`,
    output: ['3 3', '9000'],
    hints: [
      'Two object literals with the same contents are different keys.',
      'The cache doesn\u2019t know the object was changed later.',
    ],
    explanation:
      'A `Map` uses identity for object keys, so equal-looking objects miss the cache. And because `lee` was mutated after caching, memoization returned a stale value: one more reason to memoize pure functions of immutable data.',
  },
] satisfies Exercise[];
