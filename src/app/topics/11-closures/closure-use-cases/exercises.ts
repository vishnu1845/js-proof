import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'memoize',
    kind: 'write',
    title: 'Write memoize()',
    level: 'medium',
    interview: true,
    prompt:
      'Write `memoize(fn)` for functions of one argument. It returns a function that gives the same results as `fn`, but calls `fn` only once per different argument. Results like `0` or `false` must be cached too.',
    starter: `function memoize(fn) {
  // keep a cache in the closure
  return (arg) => fn(arg);
}

// Try it, then press Run:
// const slowSquare = (n) => n * n;
// const square = memoize(slowSquare);
// console.log(square(4), square(4)); // 16 16
`,
    solution: `function memoize(fn) {
  const cache = new Map(); // private to this memoized function

  return (arg) => {
    if (!cache.has(arg)) cache.set(arg, fn(arg));
    return cache.get(arg);
  };
}
`,
    tests: `test('returns the same results as fn', () => {
  const square = memoize((n) => n * n);
  expect(square(4)).toBe(16);
  expect(square(5)).toBe(25);
});
test('calls fn once per argument', () => {
  let calls = 0;
  const double = memoize((n) => {
    calls += 1;
    return n * 2;
  });
  double(3);
  double(3);
  double(3);
  expect(calls).toBe(1);
});
test('different arguments are cached separately', () => {
  let calls = 0;
  const id = memoize((n) => {
    calls += 1;
    return n;
  });
  id(1);
  id(2);
  id(1);
  expect(calls).toBe(2);
});
test('caches falsy results like 0', () => {
  let calls = 0;
  const zero = memoize(() => {
    calls += 1;
    return 0;
  });
  expect(zero('a')).toBe(0);
  expect(zero('a')).toBe(0);
  expect(calls).toBe(1);
});
test('two memoized functions keep separate caches', () => {
  const plusOne = memoize((n) => n + 1);
  const timesTen = memoize((n) => n * 10);
  expect(plusOne(2)).toBe(3);
  expect(timesTen(2)).toBe(20);
});`,
    hints: [
      'Create a `new Map()` inside `memoize`, before the `return`.',
      'In the returned function: if the map has no entry for `arg`, call `fn` and store the result.',
      'Check with `cache.has(arg)`, not with the stored value, so `0` and `false` count as cached.',
    ],
    explanation:
      'The `Map` lives in the closure, so it survives between calls and each memoized function has its own. `has()` tells "not cached yet" apart from "cached, and the answer is falsy".',
  },
  {
    id: 'gst-calculator',
    kind: 'write',
    title: 'A configurable tax calculator',
    level: 'easy',
    prompt:
      'Write `makeTaxCalculator(rate)`. It returns a function that takes a price and returns the price plus `rate` percent tax. For example, `makeTaxCalculator(18)(100)` is `118`.',
    starter: `function makeTaxCalculator(rate) {
  // return a function that remembers rate
}
`,
    solution: `function makeTaxCalculator(rate) {
  return (price) => price + (price * rate) / 100;
}
`,
    tests: `test('adds 18% to 100', () => {
  expect(makeTaxCalculator(18)(100)).toBe(118);
});
test('adds 5% to 200', () => {
  expect(makeTaxCalculator(5)(200)).toBe(210);
});
test('a 0% rate keeps the price', () => {
  expect(makeTaxCalculator(0)(499)).toBe(499);
});
test('each calculator keeps its own rate', () => {
  const gst = makeTaxCalculator(18);
  const reduced = makeTaxCalculator(5);
  expect(gst(1000)).toBe(1180);
  expect(reduced(1000)).toBe(1050);
});`,
    hints: [
      'Return an arrow function `(price) => …`. It can use `rate` from the outer function.',
      'The tax is `price * rate / 100`.',
    ],
    explanation:
      'Each call to `makeTaxCalculator` creates a new `rate` and a function that closes over it: configuration once, use many times.',
  },
  {
    id: 'once-arguments',
    kind: 'predict',
    title: 'once() ignores new arguments',
    level: 'easy',
    prompt: 'What does this code log?',
    starter: `function once(fn) {
  let done = false;
  let result;
  return (x) => {
    if (!done) {
      done = true;
      result = fn(x);
    }
    return result;
  };
}

const double = once((x) => x * 2);
console.log(double(5));
console.log(double(100));`,
    solution: `// The first call runs fn(5) and saves 10.
// Every later call returns the saved 10, whatever you pass in.`,
    output: ['10', '10'],
    hints: ['After the first call, does `fn` ever run again?'],
    explanation:
      '`done` and `result` live in the closure. After the first call `done` is `true`, so later calls skip `fn` and return the first result.',
  },
] satisfies Exercise[];
