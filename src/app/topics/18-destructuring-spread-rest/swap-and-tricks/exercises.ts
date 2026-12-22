import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'swap-items',
    kind: 'write',
    title: 'Swap without a temp variable',
    level: 'easy',
    interview: true,
    prompt:
      'Write `swapItems(list, i, j)` that swaps the items at positions `i` and `j` **in place** (mutating `list`) and returns `list`. Don\u2019t use a temporary variable: use destructuring assignment.',
    starter: `function swapItems(list, i, j) {
  list[i] = list[j];
  list[j] = list[i];
  return list;
}
`,
    solution: `function swapItems(list, i, j) {
  [list[i], list[j]] = [list[j], list[i]];
  return list;
}
`,
    tests: `test('swaps two items', () => {
  expect(swapItems(['Goku', 'Vegeta', 'Gohan'], 0, 2)).toEqual(['Gohan', 'Vegeta', 'Goku']);
});
test('mutates and returns the same array', () => {
  const list = [1, 2];
  expect(swapItems(list, 0, 1) === list).toBe(true);
  expect(list).toEqual([2, 1]);
});
test('swapping an item with itself changes nothing', () => {
  expect(swapItems(['a', 'b'], 1, 1)).toEqual(['a', 'b']);
});`,
    hints: [
      'The starter overwrites `list[i]` before reading it.',
      '`[list[i], list[j]] = [list[j], list[i]]` reads both values first.',
    ],
    explanation:
      'The right-hand array is built from the old values before any assignment happens, so both slots get the other\u2019s original value. Assignment targets in a pattern can be any assignable expression, including array slots.',
  },
  {
    id: 'fix-asi-swap',
    kind: 'fix',
    title: 'The swap that throws',
    level: 'medium',
    prompt:
      '`swapEnds(list)` should return a new array with the first and last items swapped. It\u2019s written without semicolons and throws a ReferenceError. Fix it (keep the destructuring swap).',
    starter: `function swapEnds(list) {
  let first = list[0]
  let last = list[list.length - 1]
  [first, last] = [last, first]
  return [first, ...list.slice(1, -1), last]
}
`,
    solution: `function swapEnds(list) {
  let first = list[0];
  let last = list[list.length - 1];
  [first, last] = [last, first]; // the ; above stops the [ from joining that line
  return [first, ...list.slice(1, -1), last];
}
`,
    tests: `test('swaps the ends', () => {
  expect(swapEnds(['Goku', 'Krillin', 'Yamcha', 'Vegeta'])).toEqual(['Vegeta', 'Krillin', 'Yamcha', 'Goku']);
});
test('two items', () => {
  expect(swapEnds(['a', 'b'])).toEqual(['b', 'a']);
});
test('does not mutate', () => {
  const list = [1, 2, 3];
  swapEnds(list);
  expect(list).toEqual([1, 2, 3]);
});`,
    hints: [
      'Without a semicolon, a line starting with `[` continues the line before it.',
      'The engine reads `let last = list[list.length - 1][first, last] = …`, using `last` before it exists.',
    ],
    explanation:
      'Automatic semicolon insertion doesn\u2019t add a semicolon before `[`, so the swap became part of the previous declaration and read `last` inside its own initializer (TDZ). A semicolon at the end of the previous line, or a leading `;[`, fixes it.',
  },
] satisfies Exercise[];
