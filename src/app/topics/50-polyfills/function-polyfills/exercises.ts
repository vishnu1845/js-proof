import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'my-apply',
    kind: 'polyfill',
    title: 'Write apply',
    level: 'medium',
    interview: true,
    prompt:
      'Write `myApply(fn, thisArg, args)` without `call`, `apply` or `bind`. `args` is an array or missing. For `null` and `undefined` use `globalThis`, for simple values their object version. The object must look the same afterwards, also when `fn` throws.',
    starter: `function myApply(fn, thisArg, args) {
  thisArg.fn = fn;
  return thisArg.fn(args);
}
`,
    solution: `function myApply(fn, thisArg, args = []) {
  const target = thisArg == null ? globalThis : Object(thisArg);
  const key = Symbol('fn');
  target[key] = fn;
  try {
    return target[key](...args);
  } finally {
    delete target[key];
  }
}
`,
    tests: `function describe(a, b) { return \`\${this.name} \${a} \${b}\`; }
test('sets this and passes the arguments', () => {
  expect(myApply(describe, { name: 'Nami' }, [1, 2])).toBe('Nami 1 2');
  expect(myApply(function () { return this.x; }, { x: 5 })).toBe(5);
});
test('leaves nothing behind', () => {
  const object = { fn: 'mine' };
  const seen = myApply(function () { return this.fn; }, object);
  expect(seen).toBe('mine');
  expect(Reflect.ownKeys(object)).toEqual(['fn']);
});
test('cleans up after an error', () => {
  const object = {};
  expect(() => myApply(() => { throw new Error('boom'); }, object)).toThrow('boom');
  expect(Reflect.ownKeys(object)).toEqual([]);
});
test('simple values and null', () => {
  expect(myApply(function () { return this.length; }, 'abc')).toBe(3);
  expect(myApply(function () { return this === globalThis; }, null)).toBe(true);
});`,
    hints: [
      "`Object('abc')` gives an object for a simple value.",
      '`try { return … } finally { delete … }` cleans up in every case.',
    ],
    explanation:
      'Every line answers a possible question: the symbol avoids clashes, `finally` handles errors, `Object()` handles simple values.',
  },
  {
    id: 'compose',
    kind: 'write',
    title: 'pipe and compose',
    level: 'easy',
    interview: true,
    prompt:
      'Write `pipe(...fns)` and `compose(...fns)`. Both return a function. `pipe` runs the functions from left to right, `compose` from right to left. The first function that runs gets all arguments, each following one gets the result before. Without functions the value comes back unchanged.',
    starter: `function pipe(...fns) {
  return (value) => value;
}

function compose(...fns) {
  return (value) => value;
}
`,
    solution: `function pipe(...fns) {
  if (fns.length === 0) return (value) => value;
  const [first, ...rest] = fns;
  return (...args) => rest.reduce((result, fn) => fn(result), first(...args));
}

function compose(...fns) {
  return pipe(...fns.reverse());
}
`,
    tests: `const add = (a, b) => a + b;
const double = (n) => n * 2;
const label = (n) => \`= \${n}\`;
test('pipe: left to right', () => {
  expect(pipe(add, double, label)(2, 3)).toBe('= 10');
});
test('compose: right to left', () => {
  expect(compose(label, double, add)(2, 3)).toBe('= 10');
});
test('without functions', () => {
  expect(pipe()('x')).toBe('x');
  expect(compose()('x')).toBe('x');
});`,
    hints: [
      '`reduce` carries the result from one function to the next.',
      '`compose` is `pipe` with the list turned around.',
    ],
    explanation:
      '`fns` is a new array made by the rest parameter, so `reverse` changes nothing outside. `pipe` is the easier one to read, because the order is the order of the work.',
  },
] satisfies Exercise[];
