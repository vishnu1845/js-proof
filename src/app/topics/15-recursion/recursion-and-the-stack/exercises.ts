import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'memoized-fibonacci',
    kind: 'write',
    title: 'Memoized fibonacci',
    level: 'medium',
    interview: true,
    prompt:
      'Write `fib(n)` recursively, but with a cache so each value is computed only once. `fib(30)` (832040) must take fewer than 200 calls instead of over a million. Count every call in the given `calls` variable (increase it at the start of `fib`).',
    starter: `let calls = 0;

function fib(n) {
  calls++;
  if (n < 2) return n;
  return fib(n - 1) + fib(n - 2);
}
`,
    solution: `let calls = 0;
const cache = new Map();

function fib(n) {
  calls++;
  if (n < 2) return n;
  if (cache.has(n)) return cache.get(n); // already computed: no more recursion
  const value = fib(n - 1) + fib(n - 2);
  cache.set(n, value);
  return value;
}
`,
    tests: `test('small values', () => {
  expect([0, 1, 2, 10].map(fib)).toEqual([0, 1, 1, 55]);
});
test('fib(30) takes few calls', () => {
  calls = 0;
  expect(fib(30)).toBe(832040);
  expect(calls).toBeLessThan(200);
});
test('larger values stay fast', () => {
  expect(fib(35)).toBe(9227465);
});`,
    hints: [
      'Keep a `Map` outside the function.',
      'After the base case, return the cached value if there is one; otherwise compute, store, and return.',
    ],
    explanation:
      'Without the cache, `fib(30)` needs about 2.7 million calls and `fib(50)` tens of billions. With it, each `fib(k)` is computed once and every later request is a lookup, so the call count is about `2n`.',
  },
  {
    id: 'tree-recursion-order',
    kind: 'predict',
    title: 'Two recursive calls',
    level: 'hard',
    prompt: 'What does this code log?',
    starter: `const order = [];

function visit(n) {
  if (n === 0) return 0;
  order.push(n);
  return 1 + visit(n - 1) + visit(n - 1);
}

const total = visit(3);
console.log(order.join(' '));
console.log(total);`,
    solution: `// visit(3) pushes 3, then fully finishes its first visit(2) before starting the second.
// Each visit(k) makes 2 calls to visit(k - 1): 1 + 2 + 4 = 7 non-zero calls.`,
    output: ['3 2 1 1 2 1 1', '7'],
    hints: [
      'JavaScript finishes the whole left call (all the way down) before starting the right one.',
      'Count the calls with n > 0: one for 3, two for 2, four for 1.',
    ],
    explanation:
      'The first recursive call runs to completion, with all its own sub-calls, before the second one starts: a depth-first walk. The number of calls doubles at each level, which is why tree recursion grows so fast.',
  },
] satisfies Exercise[];
