import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'max-depth',
    kind: 'write',
    title: 'Measure the maximum recursion depth',
    level: 'medium',
    interview: true,
    prompt:
      'Write `maxDepth()` that finds out how many nested calls the engine allows here: recurse until the stack overflows, catch the error, and return how deep you got. It must not throw.',
    starter: `function maxDepth() {
  let depth = 0;
  // recurse until the stack overflows
  return depth;
}

// Try it, then press Run:
// console.log(maxDepth());
`,
    solution: `function maxDepth() {
  let depth = 0;
  function dive() {
    depth += 1;
    dive();
  }
  try {
    dive();
  } catch {
    // RangeError in most engines, InternalError in Firefox: either way, we're done
  }
  return depth;
}
`,
    tests: `test('returns a large whole number', () => {
  const depth = maxDepth();
  expect(Number.isInteger(depth)).toBe(true);
  expect(depth).toBeGreaterThan(500);
});
test('does not throw', () => {
  expect(() => maxDepth()).not.toThrow();
});
test('can run twice (the stack recovers)', () => {
  expect(maxDepth()).toBeGreaterThan(500);
  expect(maxDepth()).toBeGreaterThan(500);
});`,
    hints: [
      'Write an inner function `dive()` that adds 1 to `depth` and calls itself.',
      'Call it inside `try { } catch { }`; when the stack overflows, the catch runs and you return `depth`.',
    ],
    explanation:
      'Each `dive()` call pushes a context until the engine refuses. Catching the error unwinds the whole stack, so the program carries on. The number you get varies by engine and device, which is why real code must never depend on it.',
  },
  {
    id: 'fix-base-case',
    kind: 'fix',
    title: 'Fix the endless countdown',
    level: 'easy',
    prompt:
      '`sumTo(n)` should add the whole numbers from 1 to n (`sumTo(4)` is 1 + 2 + 3 + 4 = 10, `sumTo(0)` is 0). It overflows the stack. Fix it.',
    starter: `function sumTo(n) {
  return n + sumTo(n - 1);
}
`,
    solution: `function sumTo(n) {
  if (n <= 0) return 0; // base case: nothing left to add
  return n + sumTo(n - 1);
}
`,
    tests: `test('sumTo(4) is 10', () => {
  expect(sumTo(4)).toBe(10);
});
test('sumTo(1) is 1', () => {
  expect(sumTo(1)).toBe(1);
});
test('sumTo(0) is 0', () => {
  expect(sumTo(0)).toBe(0);
});
test('sumTo(100) is 5050', () => {
  expect(sumTo(100)).toBe(5050);
});`,
    hints: [
      'When should the recursion stop? Add a base case that returns without calling `sumTo` again.',
    ],
    explanation:
      'Without a base case, `sumTo` kept calling itself with smaller and smaller numbers until the stack overflowed. `if (n <= 0) return 0` stops it, and every call moves one step closer to that.',
  },
] satisfies Exercise[];
