// Lesson 11-closures/what-is-a-closure: the reference exercises.ts. Copy this shape for every lesson.
import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'var-loop-timers',
    kind: 'predict',
    title: 'Timers in a var loop',
    level: 'easy',
    interview: true,
    prompt: 'What does this code log? Type one value per line, then run it to check.',
    starter: `for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}`,
    solution: `// var makes ONE i for the whole loop. The timers run after the loop ends, when i is 3.
// let makes a NEW i for every round, so each timer remembers its own value:
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0); // 0, 1, 2
}`,
    output: ['3', '3', '3'],
    hints: [
      'The callbacks run later, after the loop has finished.',
      'How many `i` variables does `var` create in a loop: one, or one per round?',
    ],
    explanation:
      'All three callbacks close over the same `var i`. When they finally run, the loop is over and `i` is 3. Change `var` to `let` and run it again: each round gets its own `i`.',
  },
  {
    id: 'make-counter',
    kind: 'write',
    title: 'A private counter',
    level: 'easy',
    interview: true,
    prompt:
      'Write `makeCounter(start = 0)`. It returns an object with `increment()`, `decrement()`, `reset()` and `value()`. Every counter keeps its own count, and nothing outside can change it directly.',
    starter: `function makeCounter(start = 0) {
  // return an object with increment, decrement, reset and value
}

// Try it, then press Run:
// const counter = makeCounter(5);
// counter.increment();
// console.log(counter.value()); // 6
`,
    solution: `function makeCounter(start = 0) {
  let count = start; // private: only the four functions below can see it

  return {
    increment: () => ++count,
    decrement: () => --count,
    reset: () => (count = start),
    value: () => count,
  };
}

const counter = makeCounter(5);
counter.increment();
console.log(counter.value()); // 6
`,
    tests: `test('starts at the number you pass', () => {
  expect(makeCounter(5).value()).toBe(5);
});
test('starts at 0 by default', () => {
  expect(makeCounter().value()).toBe(0);
});
test('increment and decrement change the count', () => {
  const c = makeCounter();
  c.increment();
  c.increment();
  c.decrement();
  expect(c.value()).toBe(1);
});
test('reset goes back to the start value', () => {
  const c = makeCounter(3);
  c.increment();
  c.reset();
  expect(c.value()).toBe(3);
});
test('two counters are independent', () => {
  const a = makeCounter();
  const b = makeCounter();
  a.increment();
  expect(b.value()).toBe(0);
});
test('the count is private (only functions on the object)', () => {
  const c = makeCounter();
  expect(Object.values(c).every((v) => typeof v === 'function')).toBe(true);
});`,
    hints: [
      'A variable declared inside `makeCounter` stays alive as long as the returned functions still use it. That is the closure.',
      'Start with `let count = start;` and return an object of four small functions.',
      '`increment: () => ++count` changes the count and returns the new value. `reset` sets `count` back to `start`.',
    ],
    explanation:
      'Each call to `makeCounter` creates a new `count`. The returned functions close over it, so it lives on, but no other code can reach it: that is private state without a class.',
  },
  {
    id: 'fix-once',
    kind: 'fix',
    title: 'Fix once()',
    level: 'medium',
    interview: true,
    prompt:
      '`once(fn)` should call `fn` only the first time, and return that first result on every later call. This version has a bug. Run it, read the failing test, and fix it.',
    starter: `function once(fn) {
  let called = false;
  let result;

  return function (...args) {
    if (!called) {
      result = fn.apply(this, args);
    }
    return result;
  };
}
`,
    solution: `function once(fn) {
  let called = false;
  let result;

  return function (...args) {
    if (!called) {
      called = true; // remember that we ran (set it first, in case fn throws or calls us again)
      result = fn.apply(this, args);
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
  init();
  expect(calls).toBe(1);
});
test('returns the first result every time', () => {
  const double = once((x) => x * 2);
  expect(double(2)).toBe(4);
  expect(double(10)).toBe(4);
});
test('keeps this and the arguments', () => {
  const hero = { name: 'Goku', greet: once(function (word) { return word + ', ' + this.name; }) };
  expect(hero.greet('Hi')).toBe('Hi, Goku');
});`,
    hints: [
      'The `called` flag is checked, but is it ever changed?',
      'Set `called = true` inside the `if`, before calling `fn`.',
    ],
    explanation:
      '`called` and `result` live in the closure, so every call of the returned function shares them. The bug was that `called` never became `true`.',
  },
] satisfies Exercise[];
