import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'count-calls',
    kind: 'write',
    title: 'Count the calls',
    level: 'medium',
    interview: true,
    prompt:
      'Write `countCalls(fn)` that returns a new function which calls `fn` with the same arguments (returning its result) and keeps a count in its own `calls` property, starting at 0.',
    starter: `function countCalls(fn) {
  return fn;
}
`,
    solution: `function countCalls(fn) {
  const wrapper = (...args) => {
    wrapper.calls++; // a property on the function object itself
    return fn(...args);
  };
  wrapper.calls = 0;
  return wrapper;
}
`,
    tests: `test('starts at 0', () => {
  expect(countCalls(() => {}).calls).toBe(0);
});
test('counts and passes results through', () => {
  const add = countCalls((a, b) => a + b);
  expect(add(2, 3)).toBe(5);
  expect(add(10, 20)).toBe(30);
  expect(add.calls).toBe(2);
});
test('each wrapper counts separately', () => {
  const a = countCalls(() => 1);
  const b = countCalls(() => 2);
  a();
  a();
  b();
  expect([a.calls, b.calls]).toEqual([2, 1]);
});`,
    hints: [
      'Create the wrapper function first, then set `wrapper.calls = 0`.',
      'Inside the wrapper, increase `wrapper.calls` and return `fn(...args)`.',
    ],
    explanation:
      'Functions are objects, so the wrapper can carry a `calls` property that anyone can read. The wrapper refers to itself by its variable name to update it on each call.',
  },
  {
    id: 'name-length-puzzle',
    kind: 'predict',
    title: 'name and length',
    level: 'medium',
    prompt: 'What does this code log?',
    starter: `const ninja = {
  attack() {},
  defend: () => {},
};
function jutsu(a, b, c = 1, d) {}
const bound = jutsu.bind(null, 'x');
const anon = [function () {}][0];

console.log([ninja.attack.name, ninja.defend.name, bound.name, anon.name]);
console.log([jutsu.length, bound.length, ((...all) => 0).length]);`,
    solution: `// Methods and arrow properties get their key as name. bind adds 'bound '.
// A function inside an array literal has nothing to infer a name from: ''.
// jutsu.length stops at the default: 2. bind pre-fills one: 1. Rest doesn't count: 0.`,
    output: ["['attack', 'defend', 'bound jutsu', '']", '[2, 1, 0]'],
    hints: [
      'Names are inferred from variables and object keys, not from array positions.',
      '`length` stops at the first default or rest parameter; `bind` subtracts pre-filled arguments.',
    ],
    explanation:
      'The engine infers `name` from the assignment target, so the array element stays anonymous. `length` counts only plain parameters before the first default, and a bound function\u2019s `length` drops the arguments `bind` already filled.',
  },
] satisfies Exercise[];
