import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'sum-all',
    kind: 'write',
    title: 'Add up every argument',
    level: 'easy',
    prompt:
      'Write `sumAll(...)` that returns the sum of **all** the numbers passed to it, however many there are. `sumAll()` is `0`.',
    starter: `function sumAll(a, b) {
  return a + b;
}
`,
    solution: `function sumAll(...numbers) {
  // a rest parameter collects every argument of this call into an array
  return numbers.reduce((total, n) => total + n, 0);
}
`,
    tests: `test('adds two numbers', () => {
  expect(sumAll(2, 3)).toBe(5);
});
test('adds five numbers', () => {
  expect(sumAll(1, 2, 3, 4, 5)).toBe(15);
});
test('one number', () => {
  expect(sumAll(42)).toBe(42);
});
test('no numbers gives 0', () => {
  expect(sumAll()).toBe(0);
});`,
    hints: [
      'A rest parameter `...numbers` collects all the arguments into an array.',
      '`numbers.reduce((total, n) => total + n, 0)` adds them up, starting from 0.',
    ],
    explanation:
      'Each call\u2019s context receives every argument passed. A rest parameter gathers them into a real array (better than the old `arguments` object), and `reduce` adds them.',
  },
  {
    id: 'recursion-contexts',
    kind: 'predict',
    title: 'Before and after the recursive call',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log, in order?',
    starter: `function dive(depth) {
  if (depth > 2) return;
  console.log('down', depth);
  dive(depth + 1);
  console.log('up', depth);
}

dive(1);`,
    solution: `// dive(1) logs 'down 1', calls dive(2), which logs 'down 2', calls dive(3) (returns at once).
// Then dive(2) continues: 'up 2'. Then dive(1) continues: 'up 1'.`,
    output: ['down 1', 'down 2', 'up 2', 'up 1'],
    hints: [
      'Each call keeps its own `depth`. A call\u2019s code after the recursive call runs only when that inner call returns.',
    ],
    explanation:
      'Every call has its own context with its own `depth`. The "up" lines run while the stack unwinds, in reverse order: the deepest call finishes first.',
  },
] satisfies Exercise[];
