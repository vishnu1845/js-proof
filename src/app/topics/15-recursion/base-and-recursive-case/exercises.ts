import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'factorial-and-fibonacci',
    kind: 'write',
    title: 'factorial and fibonacci, recursively',
    level: 'easy',
    interview: true,
    prompt:
      'Write recursive `factorial(n)` (with `factorial(0)` = 1) and `fibonacci(n)`, where `fibonacci(0)` = 0, `fibonacci(1)` = 1, and every other value is the sum of the two before it. No loops.',
    starter: `function factorial(n) {
  return n * factorial(n - 1);
}

function fibonacci(n) {
  return fibonacci(n - 1) + fibonacci(n - 2);
}
`,
    solution: `function factorial(n) {
  if (n <= 1) return 1; // base case
  return n * factorial(n - 1);
}

function fibonacci(n) {
  if (n < 2) return n; // base cases: 0 and 1
  return fibonacci(n - 1) + fibonacci(n - 2);
}
`,
    tests: `test('factorial', () => {
  expect(factorial(0)).toBe(1);
  expect(factorial(1)).toBe(1);
  expect(factorial(6)).toBe(720);
});
test('fibonacci', () => {
  expect([0, 1, 2, 3, 4, 5, 6, 7].map(fibonacci)).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
  expect(fibonacci(20)).toBe(6765);
});`,
    hints: [
      'Both starters have no base case, so they never stop.',
      '`factorial`: return 1 when `n <= 1`. `fibonacci`: return `n` when `n < 2`.',
    ],
    explanation:
      'The recursive cases were right; what was missing was the stopping point. `fibonacci` needs two base cases because each call looks two steps back.',
  },
  {
    id: 'trace-recursion',
    kind: 'predict',
    title: 'Trace the calls',
    level: 'medium',
    prompt: 'What does this code log?',
    starter: `function countdown(n) {
  if (n === 0) {
    console.log('liftoff');
    return;
  }
  console.log('down', n);
  countdown(n - 1);
  console.log('up', n);
}

countdown(3);`,
    solution: `// Lines before the recursive call run on the way down: 3, 2, 1.
// Lines after it run as each call returns, innermost first: 1, 2, 3.`,
    output: ['down 3', 'down 2', 'down 1', 'liftoff', 'up 1', 'up 2', 'up 3'],
    hints: [
      'Each call waits for its recursive call to finish before running the next line.',
      'The deepest call finishes first.',
    ],
    explanation:
      'Code before the recursive call runs as the calls stack up; code after it runs as they unwind, in reverse. That\u2019s why "up" counts back up.',
  },
] satisfies Exercise[];
