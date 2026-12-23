import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'which-big-o',
    kind: 'predict',
    title: 'Count the steps',
    level: 'easy',
    interview: true,
    prompt: 'What does this code log?',
    starter: `let steps = 0;
const n = 16;

for (let i = 0; i < n; i++) steps++;
for (let i = 0; i < n; i++) steps++;
console.log(steps);

steps = 0;
for (let i = 1; i < n; i *= 2) steps++;
console.log(steps);

steps = 0;
for (let i = 0; i < n; i++) for (let j = i; j < n; j++) steps++;
console.log(steps);`,
    solution: `// O(n): 16 + 16. O(log n): 1, 2, 4, 8. O(n²): 16 + 15 + … + 1 = 136, about half of n².`,
    output: ['32', '4', '136'],
    hints: ['`i *= 2`: which values does `i` have?', 'The last one: 16 + 15 + 14 + … + 1.'],
    explanation:
      'The third one makes only half of the 256 steps, but it still grows with n²: double n, and it\'s four times as many. Constants like "half" are left out.',
  },
  {
    id: 'common-items',
    kind: 'fix',
    title: 'From O(a × b) to O(a + b)',
    level: 'easy',
    interview: true,
    prompt:
      '`common(a, b)` returns the values that are in both lists, each only once, in the order of `a`. The hidden loops make it slow. Make it O(a + b).',
    starter: `function common(a, b) {
  const result = [];
  for (const value of a) {
    if (b.includes(value) && !result.includes(value)) result.push(value);
  }
  return result;
}
`,
    solution: `function common(a, b) {
  const inB = new Set(b);
  return [...new Set(a.filter((value) => inB.has(value)))];
}
`,
    tests: `test('same result', () => {
  expect(common([1, 2, 2, 3], [2, 3, 4])).toEqual([2, 3]);
  expect(common([3, 1], [1, 3])).toEqual([3, 1]);
  expect(common([], [1])).toEqual([]);
});
test('no hidden loops', () => {
  const real = Array.prototype.includes;
  let calls = 0;
  Array.prototype.includes = function (...args) { calls++; return real.apply(this, args); };
  try { common([1, 2, 3], [2, 3, 4]); } finally { Array.prototype.includes = real; }
  expect(calls).toBe(0);
});`,
    hints: ["Where are the two hidden loops? What's faster than `includes`?"],
    explanation:
      'With 10,000 items each: before up to 100 million steps, now 20,000. `new Set(a).intersection(new Set(b))` (ES2025) does it, too.',
  },
] satisfies Exercise[];
