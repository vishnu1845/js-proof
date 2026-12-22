import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'validating-user',
    kind: 'write',
    title: 'A validating Proxy for a user object',
    level: 'medium',
    interview: true,
    prompt:
      'Write `createUser(data)` that returns a Proxy around a copy of `data`. Writes are checked: `name` must be a non-empty string, `age` an integer from 0 to 150, `email` a string containing `@`. Invalid writes throw a `TypeError` and leave the value unchanged. Unknown keys can\u2019t be added (throw a `TypeError`), and `id` can never be changed or deleted. Reading works as normal.',
    starter: `function createUser(data) {
  return new Proxy(data, {});
}
`,
    solution: `const rules = {
  name: (v) => typeof v === 'string' && v.trim() !== '',
  age: (v) => Number.isInteger(v) && v >= 0 && v <= 150,
  email: (v) => typeof v === 'string' && v.includes('@'),
};

function createUser(data) {
  return new Proxy(
    { ...data }, // a copy: the caller's object can't bypass the checks
    {
      set(target, key, value, receiver) {
        if (key === 'id') throw new TypeError('id is read-only');
        if (!(key in rules)) throw new TypeError(\`unknown field \${String(key)}\`);
        if (!rules[key](value)) throw new TypeError(\`invalid \${String(key)}\`);
        return Reflect.set(target, key, value, receiver);
      },
      deleteProperty(target, key) {
        if (key === 'id') throw new TypeError('id cannot be deleted');
        return Reflect.deleteProperty(target, key);
      },
    },
  );
}
`,
    tests: `test('valid writes', () => {
  const user = createUser({ id: 1, name: 'Sasha', age: 16, email: 'sasha@scouts.org' });
  user.age = 17;
  user.name = 'Sasha Blouse';
  expect([user.age, user.name]).toEqual([17, 'Sasha Blouse']);
});
test('invalid writes throw and keep the old value', () => {
  const user = createUser({ id: 1, name: 'Connie', age: 15, email: 'c@scouts.org' });
  expect(() => {
    user.age = -1;
  }).toThrow(TypeError);
  expect(() => {
    user.name = '  ';
  }).toThrow(TypeError);
  expect(() => {
    user.email = 'nope';
  }).toThrow(TypeError);
  expect([user.age, user.name, user.email]).toEqual([15, 'Connie', 'c@scouts.org']);
});
test('id is locked and unknown keys are refused', () => {
  const user = createUser({ id: 7, name: 'Ymir', age: 20, email: 'y@x.org' });
  expect(() => {
    user.id = 8;
  }).toThrow(TypeError);
  expect(() => {
    delete user.id;
  }).toThrow(TypeError);
  expect(() => {
    user.role = 'admin';
  }).toThrow(TypeError);
  expect(user.id).toBe(7);
  expect('role' in user).toBe(false);
});
test('works on a copy', () => {
  const data = { id: 1, name: 'Bertholdt', age: 17, email: 'b@x.org' };
  createUser(data).age = 18;
  expect(data.age).toBe(17);
});`,
    hints: [
      'Keep a table of check functions, one per allowed field.',
      'In `set`: refuse `id`, refuse keys without a rule, refuse values that fail the rule, otherwise `Reflect.set`.',
      'Add a `deleteProperty` trap for `id`, and wrap a copy (`{ ...data }`).',
    ],
    explanation:
      'All writes pass through the `set` trap, so one place enforces the rules for every field. Throwing gives callers a clear message, and wrapping a copy means nobody holds an unprotected reference to the real data.',
  },
  {
    id: 'default-dict',
    kind: 'write',
    title: 'A counter with default values',
    level: 'easy',
    prompt:
      'Write `withDefault(fallback)` returning a Proxy over an empty object where reading a missing key returns `fallback` (existing keys return their value). Use it so `counts[word]++` works without checking first. `Object.keys` must only list keys that were actually set, and `in` must stay honest.',
    starter: `function withDefault(fallback) {
  return {};
}
`,
    solution: `function withDefault(fallback) {
  return new Proxy(
    {},
    {
      get(target, key, receiver) {
        return key in target ? Reflect.get(target, key, receiver) : fallback;
      },
    },
  );
}
`,
    tests: `test('missing keys give the fallback', () => {
  const counts = withDefault(0);
  expect(counts.Reiner).toBe(0);
});
test('counting words', () => {
  const counts = withDefault(0);
  for (const word of ['titan', 'wall', 'titan', 'titan']) counts[word]++;
  expect([counts.titan, counts.wall, counts.sea]).toEqual([3, 1, 0]);
  expect(Object.keys(counts)).toEqual(['titan', 'wall']);
  expect('sea' in counts).toBe(false);
});`,
    hints: [
      'Only a `get` trap is needed.',
      'Return `fallback` when `!(key in target)`; otherwise forward with `Reflect.get`.',
    ],
    explanation:
      'The `get` trap fills in missing reads without storing anything, so keys only appear once they\u2019re assigned. `counts[word]++` reads the fallback `0`, then the normal `set` stores `1`.',
  },
] satisfies Exercise[];
