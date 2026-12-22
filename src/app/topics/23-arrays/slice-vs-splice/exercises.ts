import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'chunk',
    kind: 'write',
    title: 'chunk(arr, size)',
    level: 'easy',
    interview: true,
    prompt:
      'Write `chunk(arr, size)` that splits an array into groups of `size` items: `chunk([1, 2, 3, 4, 5], 2)` is `[[1, 2], [3, 4], [5]]`. Throw a `RangeError` if `size` isn\u2019t a positive integer. Don\u2019t change the input.',
    starter: `function chunk(arr, size) {
  return [arr.splice(0, size)];
}
`,
    solution: `function chunk(arr, size) {
  if (!Number.isInteger(size) || size < 1) throw new RangeError('size must be a positive integer');
  const result = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size)); // slice copies; the input stays intact
  }
  return result;
}
`,
    tests: `test('splits into groups', () => {
  expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
  expect(chunk(['Luffy', 'Zoro', 'Nami'], 3)).toEqual([['Luffy', 'Zoro', 'Nami']]);
  expect(chunk([1, 2], 5)).toEqual([[1, 2]]);
  expect(chunk([], 2)).toEqual([]);
});
test('does not mutate the input', () => {
  const input = [1, 2, 3];
  chunk(input, 2);
  expect(input).toEqual([1, 2, 3]);
});
test('rejects bad sizes', () => {
  expect(() => chunk([1], 0)).toThrow(RangeError);
  expect(() => chunk([1], 1.5)).toThrow(RangeError);
});`,
    hints: [
      '`splice` cuts items out of the caller\u2019s array; `slice` copies a range.',
      'Step through the indexes `0, size, 2·size, …` and slice `i` to `i + size`.',
    ],
    explanation:
      'Stepping through the indexes by `size` and slicing each window produces every group without touching the input, and the last slice is simply shorter. Validating `size` first matters: with `0`, a loop that steps by `size` would never end.',
  },
  {
    id: 'fix-remove-at',
    kind: 'fix',
    title: 'withoutIndex must not mutate',
    level: 'easy',
    prompt:
      '`withoutIndex(list, index)` should return a **new** array without the item at `index` (negative indexes count from the end), leaving `list` alone. It currently returns the removed item and changes `list`. Fix it.',
    starter: `function withoutIndex(list, index) {
  return list.splice(index, 1);
}
`,
    solution: `function withoutIndex(list, index) {
  return list.toSpliced(index, 1); // ES2023: splice without mutating
}
`,
    tests: `test('returns the array without the item', () => {
  expect(withoutIndex(['Luffy', 'Zoro', 'Nami'], 1)).toEqual(['Luffy', 'Nami']);
  expect(withoutIndex(['Luffy', 'Zoro', 'Nami'], -1)).toEqual(['Luffy', 'Zoro']);
});
test('leaves the input alone', () => {
  const list = ['a', 'b', 'c'];
  withoutIndex(list, 0);
  expect(list).toEqual(['a', 'b', 'c']);
});`,
    hints: [
      '`splice` returns the *removed* items and mutates the array.',
      '`toSpliced(index, 1)` returns a new array instead (or combine two `slice` calls).',
    ],
    explanation:
      '`splice` is built for in-place surgery, so it returns what it cut out. `toSpliced` takes the same arguments but returns the new array and leaves the original untouched, which is what a "without" helper promises.',
  },
] satisfies Exercise[];
