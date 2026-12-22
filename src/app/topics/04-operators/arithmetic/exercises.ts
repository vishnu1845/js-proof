import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'arithmetic-puzzle',
    kind: 'predict',
    title: 'Remainders and powers',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `console.log(10 % 4, -10 % 4, 10 % -4);
console.log(2 ** 3 ** 2, (2 ** 3) ** 2);
console.log(5 / 2, 5 / 0, -5 % 5);
console.log('6' / '2', '6' + 2, '6' - 2);`,
    solution: `// % keeps the sign of the left number: 2, -2, 2.
// ** groups from the right: 2 ** 9 = 512, then 8 ** 2 = 64.
// 5 / 0 is Infinity. -5 % 5 is -0, which console.log shows as -0.
// / and - convert strings to numbers; + joins.`,
    output: ['2 -2 2', '512 64', '2.5 Infinity -0', '3 62 4'],
    hints: [
      'The remainder takes the sign of the left operand.',
      '`a ** b ** c` means `a ** (b ** c)`.',
      'Only `+` prefers strings.',
    ],
    explanation:
      '`%` follows the sign of the left number (even when the result is zero, so you get `-0`). `**` is right-associative. `+` with a string concatenates, while the other operators always convert to numbers.',
  },
  {
    id: 'wrap-index',
    kind: 'write',
    title: 'Wrap around a list',
    level: 'medium',
    prompt:
      'Write `wrap(index, length)` that turns any whole number into a valid index from `0` to `length - 1`, wrapping around in both directions: `wrap(5, 4)` is `1` and `wrap(-1, 4)` is `3`. Useful for carousels and circular menus.',
    starter: `function wrap(index, length) {
  return index % length;
}
`,
    solution: `function wrap(index, length) {
  // % alone keeps the sign of index, so shift negatives into range
  return ((index % length) + length) % length;
}
`,
    tests: `test('inside the range stays the same', () => {
  expect(wrap(0, 4)).toBe(0);
  expect(wrap(3, 4)).toBe(3);
});
test('past the end wraps to the start', () => {
  expect(wrap(4, 4)).toBe(0);
  expect(wrap(5, 4)).toBe(1);
  expect(wrap(13, 4)).toBe(1);
});
test('before the start wraps to the end', () => {
  expect(wrap(-1, 4)).toBe(3);
  expect(wrap(-4, 4)).toBe(0);
  expect(wrap(-9, 4)).toBe(3);
});
test('never returns -0', () => {
  expect(Object.is(wrap(-4, 4), 0)).toBe(true);
});`,
    hints: [
      '`-1 % 4` is `-1`, not `3`.',
      'Add `length` to the remainder, then take `% length` again.',
    ],
    explanation:
      'JavaScript\u2019s `%` is a remainder that keeps the sign of the left number. Adding `length` moves any negative remainder into range, and the second `%` handles the positive case. The extra `% length` also turns `-0` into `0`.',
  },
] satisfies Exercise[];
