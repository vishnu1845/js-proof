import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'safe-merge',
    kind: 'fix',
    title: 'A merge without a hole',
    level: 'medium',
    interview: true,
    prompt:
      '`merge(target, source)` copies nested objects deeply into `target` and returns it. It works, but it’s open to prototype pollution. Close the hole: ignore the keys `__proto__`, `constructor` and `prototype` at every depth, and only copy own properties.',
    starter: `function merge(target, source) {
  for (const key in source) {
    const value = source[key];
    if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
      target[key] = merge(target[key] ?? {}, value);
    } else {
      target[key] = value;
    }
  }
  return target;
}
`,
    solution: `const FORBIDDEN = ['__proto__', 'constructor', 'prototype'];

function merge(target, source) {
  for (const key of Object.keys(source)) {
    if (FORBIDDEN.includes(key)) continue;
    const value = source[key];
    if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
      target[key] = merge(Object.hasOwn(target, key) ? (target[key] ?? {}) : {}, value);
    } else {
      target[key] = value;
    }
  }
  return target;
}
`,
    tests: `const cleanUp = () => { for (const key of ['isAdmin', 'x']) delete Object.prototype[key]; };
test('still merges', () => {
  expect(merge({ a: { x: 1 }, b: 1 }, { a: { y: 2 }, b: 2, c: [1] })).toEqual({ a: { x: 1, y: 2 }, b: 2, c: [1] });
});
test('__proto__ does nothing', () => {
  merge({}, JSON.parse('{"__proto__":{"isAdmin":true}}'));
  const polluted = {}.isAdmin;
  cleanUp();
  expect(polluted).toBe(undefined);
});
test('also deep inside, and with constructor', () => {
  merge({}, JSON.parse('{"a":{"__proto__":{"isAdmin":true}},"constructor":{"prototype":{"x":1}}}'));
  const polluted = [{}.isAdmin, {}.x];
  cleanUp();
  expect(polluted).toEqual([undefined, undefined]);
});
test('only own properties', () => {
  expect(Object.keys(merge({}, Object.create({ inherited: 1 }, { own: { value: 2, enumerable: true } })))).toEqual(['own']);
});`,
    hints: [
      "`for...in` also visits inherited keys. `Object.keys` doesn't.",
      'Skip the three names before you do anything with them.',
    ],
    explanation:
      'Three words in a list close the hole. Because the function calls itself, the check works at every depth.',
  },
] satisfies Exercise[];
