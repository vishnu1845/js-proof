import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'write-curry',
    kind: 'write',
    title: 'curry(fn) for any number of arguments',
    level: 'hard',
    interview: true,
    prompt:
      'Write `curry(fn)` that returns a curried version of `fn`. It collects arguments over as many calls as needed (one or several per call) and calls `fn` once it has `fn.length` arguments. `curry((a, b, c) => a + b + c)(1)(2)(3)`, `(1, 2)(3)` and `(1)(2, 3)` all give 6.',
    starter: `function curry(fn) {
  return (a) => (b) => fn(a, b);
}
`,
    solution: `function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn(...args); // enough arguments: run it
    }
    return (...more) => curried(...args, ...more); // otherwise wait for more
  };
}
`,
    tests: `const add3 = (a, b, c) => a + b + c;
test('one argument at a time', () => {
  expect(curry(add3)(1)(2)(3)).toBe(6);
});
test('several at once', () => {
  expect(curry(add3)(1, 2)(3)).toBe(6);
  expect(curry(add3)(1)(2, 3)).toBe(6);
  expect(curry(add3)(1, 2, 3)).toBe(6);
});
test('steps can be reused', () => {
  const add10 = curry(add3)(10);
  expect(add10(1)(1)).toBe(12);
  expect(add10(5, 5)).toBe(20);
});
test('works for other arities', () => {
  const greet = curry((greeting, name) => \`\${greeting}, \${name}!\`);
  expect(['Naruto', 'Hinata'].map(greet('Hello'))).toEqual(['Hello, Naruto!', 'Hello, Hinata!']);
});`,
    hints: [
      'Return a function `curried(...args)` that checks `args.length >= fn.length`.',
      'If there are enough, call `fn(...args)`. If not, return `(...more) => curried(...args, ...more)`.',
    ],
    explanation:
      'Each partial call returns a new function closing over the arguments so far, and calls `curried` again with the combined list. Once the count reaches `fn.length`, the original function runs. Because earlier steps never change, they can be reused.',
  },
  {
    id: 'infinite-sum',
    kind: 'write',
    title: 'Infinite currying: sum(1)(2)(3)()',
    level: 'hard',
    interview: true,
    prompt:
      'Write `sum` so that it can be called with one number at a time any number of times, and returns the total when called with no argument: `sum(1)(2)(3)()` is 6, `sum(5)()` is 5.',
    starter: `function sum(a) {
  return (b) => a + b;
}
`,
    solution: `function sum(a) {
  return (b) => (b === undefined ? a : sum(a + b)); // no argument: done; otherwise keep adding
}
`,
    tests: `test('adds until called with nothing', () => {
  expect(sum(1)(2)(3)()).toBe(6);
  expect(sum(5)()).toBe(5);
});
test('works with many calls', () => {
  expect(sum(1)(1)(1)(1)(1)(1)(1)(1)(1)(1)()).toBe(10);
});
test('0 is a valid number', () => {
  expect(sum(0)(3)(0)()).toBe(3);
});`,
    hints: [
      'Each call returns a function that looks at its argument.',
      'If the argument is `undefined`, return the total; otherwise return `sum(total + b)`.',
    ],
    explanation:
      'Every step closes over the running total. Calling with no argument (`undefined`) ends the chain. Checking `=== undefined` instead of truthiness keeps `0` working.',
  },
] satisfies Exercise[];
