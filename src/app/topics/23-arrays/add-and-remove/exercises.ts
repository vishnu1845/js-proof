import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'return-values-puzzle',
    kind: 'predict',
    title: 'What do they return?',
    level: 'easy',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const deck = ['Sanji'];
const a = deck.push('Robin');
const b = deck.unshift('Franky', 'Brook');
const c = deck.pop();
const d = deck.shift();
const e = [].shift();

const original = ['Chopper'];
const grown = [...original, 'Jinbe'];
const result = original.push('Jinbe');

console.log(a, b, c, d, e);
console.log(deck, grown, result, original);`,
    solution: `// push and unshift return the new length (2, then 4). pop and shift return the removed item.
// shift on an empty array gives undefined.
// Spread makes a new array; push changes original and returns its new length.`,
    output: [
      '2 4 Robin Franky undefined',
      "['Brook', 'Sanji'] ['Chopper', 'Jinbe'] 2 ['Chopper', 'Jinbe']",
    ],
    hints: [
      'Adding methods return a length; removing methods return the item.',
      "`unshift('Franky', 'Brook')` keeps the arguments in that order at the front.",
    ],
    explanation:
      'The return values are the classic gotcha: lengths from `push`/`unshift`, removed items from `pop`/`shift`, `undefined` when there\u2019s nothing to remove. Spread builds a new array, while `push` mutates the original.',
  },
  {
    id: 'rotate',
    kind: 'write',
    title: 'rotate(arr, k) without mutating',
    level: 'medium',
    prompt:
      'Write `rotate(arr, k)` returning a **new** array rotated **right** by `k` steps: `rotate([1, 2, 3, 4, 5], 2)` is `[4, 5, 1, 2, 3]`. A negative `k` rotates left, and `k` larger than the length wraps around. The input must not change.',
    starter: `function rotate(arr, k) {
  for (let i = 0; i < k; i++) arr.unshift(arr.pop());
  return arr;
}
`,
    solution: `function rotate(arr, k) {
  const n = arr.length;
  if (n === 0) return [];
  const shift = ((k % n) + n) % n; // normalise: 0 ≤ shift < n, also for negative k
  return [...arr.slice(n - shift), ...arr.slice(0, n - shift)];
}
`,
    tests: `test('rotates right', () => {
  expect(rotate([1, 2, 3, 4, 5], 2)).toEqual([4, 5, 1, 2, 3]);
  expect(rotate(['Luffy', 'Zoro', 'Nami'], 1)).toEqual(['Nami', 'Luffy', 'Zoro']);
});
test('negative k rotates left', () => {
  expect(rotate([1, 2, 3, 4, 5], -1)).toEqual([2, 3, 4, 5, 1]);
});
test('wraps around and handles edge cases', () => {
  expect(rotate([1, 2, 3], 7)).toEqual([3, 1, 2]);
  expect(rotate([1, 2, 3], 0)).toEqual([1, 2, 3]);
  expect(rotate([], 3)).toEqual([]);
});
test('does not mutate', () => {
  const input = [1, 2, 3];
  rotate(input, 1);
  expect(input).toEqual([1, 2, 3]);
});`,
    hints: [
      '`((k % n) + n) % n` turns any `k` (negative or huge) into a step count between 0 and n − 1.',
      'The last `shift` items move to the front: `[...arr.slice(n - shift), ...arr.slice(0, n - shift)]`.',
    ],
    explanation:
      'Normalising `k` with the double modulo handles negative and oversized rotations in one step, and two `slice` calls build the result without touching the input. One pass, O(n), instead of `k` mutating `pop`/`unshift` rounds.',
  },
] satisfies Exercise[];
