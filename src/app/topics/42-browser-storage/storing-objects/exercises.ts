import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'expiring-store',
    kind: 'write',
    title: 'Storage with an expiry date',
    level: 'medium',
    interview: true,
    env: 'dom',
    prompt:
      'Write `createStore(storage, now = Date.now)` with `set(key, value, ms)`, `get(key)` and `remove(key)`. Values can be anything that JSON can hold. With `ms`, the value is only valid that long: afterwards `get` gives `null` and also removes the key. Missing or broken entries give `null`.',
    starter: `function createStore(storage, now = Date.now) {
  return {
    set(key, value, ms) {
      storage.setItem(key, value);
    },
    get(key) {
      return storage.getItem(key);
    },
    remove(key) {
      storage.removeItem(key);
    },
  };
}
`,
    solution: `function createStore(storage, now = Date.now) {
  return {
    set(key, value, ms) {
      const expires = ms === undefined ? null : now() + ms;
      storage.setItem(key, JSON.stringify({ value, expires }));
    },
    get(key) {
      try {
        const entry = JSON.parse(storage.getItem(key));
        if (entry === null) return null;
        if (entry.expires !== null && now() >= entry.expires) {
          storage.removeItem(key);
          return null;
        }
        return entry.value;
      } catch {
        return null;
      }
    },
    remove(key) {
      storage.removeItem(key);
    },
  };
}
`,
    tests: `let time = 1000;
const store = createStore(localStorage, () => time);
test('keeps the type', () => {
  store.set('user', { name: 'Nami', level: 3 });
  store.set('sound', false);
  expect(store.get('user')).toEqual({ name: 'Nami', level: 3 });
  expect(store.get('sound')).toBe(false);
});
test('expires', () => {
  store.set('code', 1234, 500);
  time = 1499;
  expect(store.get('code')).toBe(1234);
  time = 1500;
  expect(store.get('code')).toBe(null);
  expect(localStorage.getItem('code')).toBe(null);
});
test('missing, broken and removed', () => {
  localStorage.setItem('bad', '{oops');
  expect(store.get('bad')).toBe(null);
  expect(store.get('nothing')).toBe(null);
  store.remove('user');
  expect(store.get('user')).toBe(null);
});`,
    hints: [
      'Store an object with two parts: `{ value, expires }`.',
      '`expires` is `now() + ms`, or `null` for "never".',
    ],
    explanation:
      'The storage has no clock, so you store the end time next to the value and check it when reading. Passing `now` as an argument lets the test travel in time.',
  },
] satisfies Exercise[];
