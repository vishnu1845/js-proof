import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'upsert-polyfill',
    kind: 'polyfill',
    title: 'Write getOrInsert yourself',
    level: 'medium',
    interview: true,
    prompt:
      'Write `getOrInsert(map, key, value)` and `getOrInsertComputed(map, key, fn)` as functions, without the new methods. A key that exists with the value `undefined` counts as existing. `fn` gets the key and runs only if it’s needed.',
    starter: `function getOrInsert(map, key, value) {
  return map.get(key) ?? value;
}

function getOrInsertComputed(map, key, fn) {
  return map.get(key) ?? fn(key);
}
`,
    solution: `function getOrInsert(map, key, value) {
  if (!map.has(key)) map.set(key, value);
  return map.get(key);
}

function getOrInsertComputed(map, key, fn) {
  if (!map.has(key)) map.set(key, fn(key));
  return map.get(key);
}
`,
    tests: `test('inserts and returns the same value', () => {
  const map = new Map();
  getOrInsert(map, 'a', []).push(1);
  getOrInsert(map, 'a', []).push(2);
  expect(map.get('a')).toEqual([1, 2]);
});
test('undefined counts as existing', () => {
  const map = new Map([['x', undefined]]);
  expect(getOrInsert(map, 'x', 5)).toBe(undefined);
});
test('computed only when needed', () => {
  const map = new Map();
  let calls = 0;
  const double = (key) => { calls++; return key * 2; };
  expect(getOrInsertComputed(map, 4, double)).toBe(8);
  expect(getOrInsertComputed(map, 4, double)).toBe(8);
  expect(calls).toBe(1);
});`,
    hints: ['`get` can\'t tell "missing" from "there, but undefined". Which method can?'],
    explanation:
      'Two lines, and you understand the new method completely. That\'s also a good way to answer "have you heard of the new features?".',
  },
] satisfies Exercise[];
