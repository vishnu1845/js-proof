import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'weakref-cache',
    kind: 'fix',
    title: 'The cache that crashes',
    level: 'medium',
    prompt:
      '`WeakCache` keeps values with `WeakRef`, so they can be cleaned up. `get(key)` should return the value, or `undefined` if the key was never set or the value is gone. Now it returns the wrong thing and crashes for unknown keys. Fix it.',
    starter: `class WeakCache {
  #refs = new Map();

  set(key, value) {
    this.#refs.set(key, new WeakRef(value));
  }

  get(key) {
    return this.#refs.get(key).deref;
  }
}
`,
    solution: `class WeakCache {
  #refs = new Map();

  set(key, value) {
    this.#refs.set(key, new WeakRef(value));
  }

  get(key) {
    return this.#refs.get(key)?.deref(); // no ref, or the value is gone: undefined
  }
}
`,
    tests: `test('returns the stored object', () => {
  const cache = new WeakCache();
  const image = { url: '/zoro.png' };
  cache.set('zoro', image);
  expect(cache.get('zoro')).toBe(image);
});
test('unknown keys give undefined', () => {
  expect(new WeakCache().get('nobody')).toBe(undefined);
});
test('a value that is gone gives undefined', () => {
  const Real = globalThis.WeakRef;
  globalThis.WeakRef = class { deref() { return undefined; } };
  try {
    const cache = new WeakCache();
    cache.set('old', {});
    expect(cache.get('old')).toBe(undefined);
  } finally {
    globalThis.WeakRef = Real;
  }
});`,
    hints: [
      '`deref` is a method. What do you get without `( )`?',
      'What does `Map.get` return for an unknown key?',
    ],
    explanation:
      'Two different “nothing here” cases: no `WeakRef` for this key (`?.`), and a `WeakRef` whose object is gone (`deref()` gives `undefined`). Now both give `undefined`.',
  },
] satisfies Exercise[];
