import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'forwarding-wrapper',
    kind: 'write',
    title: 'A wrapper that keeps this',
    level: 'medium',
    interview: true,
    prompt:
      'Write `once(fn)` that returns a function which calls `fn` only the first time (with the same `this` and arguments) and returns that first result on every later call. It must work for methods too.',
    starter: `function once(fn) {
  let result;
  return (...args) => {
    result = fn(...args);
    return result;
  };
}
`,
    solution: `function once(fn) {
  let done = false;
  let result;
  return function (...args) {
    if (!done) {
      done = true;
      result = fn.apply(this, args); // forward this and the arguments
    }
    return result;
  };
}
`,
    tests: `test('calls fn only once', () => {
  let calls = 0;
  const init = once(() => ++calls);
  init();
  init();
  expect(calls).toBe(1);
});
test('returns the first result every time', () => {
  const pick = once((x) => x);
  expect(pick('first')).toBe('first');
  expect(pick('second')).toBe('first');
});
test('keeps this for methods', () => {
  const ninja = {
    name: 'Shino',
    intro: once(function (greeting) {
      return \`\${greeting}, I am \${this.name}\`;
    }),
  };
  expect(ninja.intro('Hello')).toBe('Hello, I am Shino');
});`,
    hints: [
      'An arrow wrapper can\u2019t receive a `this`; use a regular `function`.',
      'Forward with `fn.apply(this, args)` and remember the result in a variable.',
    ],
    explanation:
      'The wrapper must be a regular function so a method call gives it the right `this`, and `apply` passes that `this` plus the collected arguments on to `fn`. A flag makes sure `fn` runs only once.',
  },
  {
    id: 'apply-puzzle',
    kind: 'predict',
    title: 'apply edge cases',
    level: 'medium',
    prompt: 'What does this code log? (A caught error logs its name.)',
    starter: `function list() {
  return Array.from(arguments).join('+') || '(nothing)';
}

console.log(list.apply(null, ['a', 'b']));
console.log(list.apply(null, { 0: 'x', 1: 'y', length: 2 }));
console.log(list.apply(null), list.apply(null, []));
console.log(Math.max.apply(null, []), Reflect.apply(Math.min, null, [4, 2, 8]));

try {
  list.apply(null, 'ab');
} catch (error) {
  console.log(error.name);
}`,
    solution: `// Any array-like works as the argument list. null or [] means no arguments.
// Math.max() with nothing is -Infinity. Reflect.apply works like apply.
// A string primitive isn't an object, so apply throws.`,
    output: ['a+b', 'x+y', '(nothing) (nothing)', '-Infinity 2', 'TypeError'],
    hints: [
      'The second argument can be any object with `length` and indexes.',
      '`Math.max()` with no arguments returns `-Infinity`.',
    ],
    explanation:
      '`apply` reads its second argument as an array-like object, so a plain object with `length` works and a primitive string throws. Leaving it out passes no arguments.',
  },
] satisfies Exercise[];
