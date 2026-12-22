import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'stack-and-timer',
    kind: 'predict',
    title: 'The stack and a timer',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log, in order?',
    starter: `function a() {
  console.log('a');
  setTimeout(() => console.log('timeout'), 0);
  b();
}

function b() {
  console.log('b');
}

a();
console.log('end');`,
    solution: `// a runs, schedules the timer, calls b. b logs, returns, a returns.
// The global code logs 'end'. Only then, with the stack empty, the timer callback runs.`,
    output: ['a', 'b', 'end', 'timeout'],
    hints: ['A timer callback can\u2019t run while anything is still on the call stack.'],
    explanation:
      'Synchronous calls push and pop on the call stack in order. The timer callback waits in a queue until the stack is empty, which is after the last line of the script.',
  },
  {
    id: 'trace-depth',
    kind: 'write',
    title: 'Track the stack depth',
    level: 'medium',
    prompt:
      'Make `trace(name, fn)` return a wrapped version of `fn` that pushes `name` onto the `stack` array when it starts and pops it when it finishes (even if it throws). While a wrapped function runs, `stack` shows what\u2019s on the call stack.',
    starter: `const stack = [];

function trace(name, fn) {
  return fn;
}
`,
    solution: `const stack = [];

function trace(name, fn) {
  return (...args) => {
    stack.push(name); // like pushing an execution context
    try {
      return fn(...args);
    } finally {
      stack.pop(); // popped on return or on throw
    }
  };
}
`,
    tests: `test('the stack is empty when nothing runs', () => {
  expect(stack).toEqual([]);
});
test('nested calls build up the stack', () => {
  let seen = [];
  const inner = trace('inner', () => {
    seen = [...stack];
  });
  const outer = trace('outer', () => inner());
  outer();
  expect(seen).toEqual(['outer', 'inner']);
  expect(stack).toEqual([]);
});
test('return values pass through', () => {
  const double = trace('double', (n) => n * 2);
  expect(double(21)).toBe(42);
});
test('a throwing function is still popped', () => {
  const fail = trace('fail', () => {
    throw new Error('boom');
  });
  expect(() => fail()).toThrow('boom');
  expect(stack).toEqual([]);
});`,
    hints: [
      'Return a new function `(...args) => { ... }` that calls `fn(...args)` in the middle.',
      '`stack.push(name)` before the call, `stack.pop()` after it.',
      'Use `try { return fn(...args); } finally { stack.pop(); }` so the pop happens even when `fn` throws.',
    ],
    explanation:
      'The wrapper mimics the engine: push when the call starts, pop when it ends. `finally` runs on both return and throw, the same way the engine pops a context when an error leaves a function.',
  },
] satisfies Exercise[];
