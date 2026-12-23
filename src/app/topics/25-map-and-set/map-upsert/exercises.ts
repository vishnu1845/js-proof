import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'my-get-or-insert',
    kind: 'polyfill',
    title: 'Write getOrInsertComputed',
    level: 'easy',
    interview: true,
    prompt:
      'Write `getOrInsertComputed(map, key, fn)` without the built-in one. If the key exists, return its value. If not, store `fn(key)` and return it. `fn` must run only when the key is missing.',
    starter: `function getOrInsertComputed(map, key, fn) {
  const value = map.get(key) || fn(key);
  map.set(key, value);
  return value;
}
`,
    solution: `function getOrInsertComputed(map, key, fn) {
  if (!map.has(key)) map.set(key, fn(key));
  return map.get(key);
}
`,
    tests: `test('adds a missing key', () => {
  const map = new Map();
  expect(getOrInsertComputed(map, 'a', (key) => key + '!')).toBe('a!');
  expect(map.get('a')).toBe('a!');
});
test('returns the existing value and does not call fn', () => {
  const map = new Map([['a', 1]]);
  let calls = 0;
  expect(getOrInsertComputed(map, 'a', () => { calls++; return 2; })).toBe(1);
  expect(calls).toBe(0);
});
test('keeps falsy values', () => {
  const map = new Map([['zero', 0], ['nothing', undefined]]);
  expect(getOrInsertComputed(map, 'zero', () => 10)).toBe(0);
  expect(getOrInsertComputed(map, 'nothing', () => 10)).toBe(undefined);
});
test('returns the stored object, so you can add to it', () => {
  const map = new Map();
  getOrInsertComputed(map, 'team', () => []).push('Goku');
  getOrInsertComputed(map, 'team', () => []).push('Gohan');
  expect(map.get('team')).toEqual(['Goku', 'Gohan']);
});`,
    hints: [
      'What happens with `||` when the stored value is `0`?',
      'Ask the map if the **key** is there: `has`.',
    ],
    explanation:
      "`has` asks about the key, `||` asks about the value. With `||`, a stored `0`, `''` or `false` looks like “missing” and is replaced.",
  },
  {
    id: 'upsert-puzzle',
    kind: 'predict',
    title: 'Insert, or not?',
    level: 'medium',
    prompt: 'What does this code log?',
    starter: `const map = new Map([['lives', 0]]);

console.log(map.getOrInsert('lives', 3));
console.log(map.getOrInsert('coins', 5));
console.log(map.getOrInsert('coins', 9));

map.getOrInsert('items', []).push('kunai');
map.getOrInsert('items', []).push('scroll');
console.log(map.get('items'), map.size);`,
    solution: `// 'lives' exists (its value is 0), so it stays 0.
// 'coins' is added once with 5. The 9 is ignored.
// Both calls for 'items' get the same array.`,
    output: ['0', '5', '5', "['kunai', 'scroll'] 3"],
    hints: [
      'Does it look at the key or at the value?',
      'The second `[]` for `items`: is it stored?',
    ],
    explanation:
      '`getOrInsert` only asks if the key exists. The default is used the first time and ignored after that, so both `push` calls reach the same array.',
  },
] satisfies Exercise[];
