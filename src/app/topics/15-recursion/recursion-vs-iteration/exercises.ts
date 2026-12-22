import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'fix-deep-sum',
    kind: 'fix',
    title: 'Fix the sum that overflows',
    level: 'easy',
    prompt:
      '`sumTo(n)` works for small `n` but throws for `sumTo(100000)` (the call stack overflows). Rewrite it as a loop so it works for any `n`.',
    starter: `function sumTo(n) {
  if (n <= 0) return 0;
  return n + sumTo(n - 1);
}
`,
    solution: `function sumTo(n) {
  let total = 0;
  for (let i = 1; i <= n; i++) total += i; // no stack growth
  return total;
}
`,
    tests: `test('small values', () => {
  expect(sumTo(0)).toBe(0);
  expect(sumTo(10)).toBe(55);
});
test('very large n', () => {
  expect(sumTo(100000)).toBe(5000050000);
  expect(sumTo(1000000)).toBe(500000500000);
});`,
    hints: ['Keep a running `total` and add each number in a `for` loop.'],
    explanation:
      'Each recursive call waited on the stack for the next one, so 100 000 nested calls exceeded the limit. The loop keeps one variable and one context, however big `n` gets.',
  },
  {
    id: 'deep-count-iterative',
    kind: 'write',
    title: 'Count values in very deep nesting',
    level: 'hard',
    interview: true,
    prompt:
      'Write `countValues(nested)` that counts every non-array value inside nested arrays, at any depth. It must work even for arrays nested 50 000 levels deep, so use a loop with your own stack instead of recursion.',
    starter: `function countValues(nested) {
  let count = 0;
  for (const item of nested) {
    count += Array.isArray(item) ? countValues(item) : 1;
  }
  return count;
}
`,
    solution: `function countValues(nested) {
  const stack = [nested];
  let count = 0;
  while (stack.length > 0) {
    const item = stack.pop();
    if (Array.isArray(item)) {
      for (const child of item) stack.push(child); // work for later, on the heap
    } else {
      count++;
    }
  }
  return count;
}
`,
    tests: `test('mixed nesting', () => {
  expect(countValues([1, [2, [3, [4, 5]], 6], [[7]]])).toBe(7);
  expect(countValues([])).toBe(0);
  expect(countValues([[], [[]]])).toBe(0);
});
test('50 000 levels deep', () => {
  let deep = ['bottom'];
  for (let i = 0; i < 50000; i++) deep = [deep, i];
  expect(countValues(deep)).toBe(50001);
});`,
    hints: [
      'Start with `const stack = [nested]` and loop while it isn\u2019t empty.',
      'Pop an item: if it\u2019s an array, push its children; otherwise count it.',
      'Push children one by one (not with spread) so a huge array can\u2019t hit the argument limit.',
    ],
    explanation:
      'The explicit stack holds the arrays still to explore. It lives in ordinary memory, so the depth is limited only by memory, not by the call stack.',
  },
] satisfies Exercise[];
