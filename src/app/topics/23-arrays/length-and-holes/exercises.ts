import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'holes-puzzle',
    kind: 'predict',
    title: '[1, , 3].length and map over holes',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const arr = [1, , 3];
console.log(arr.length, 1 in arr, arr[1]);
console.log(arr.map((x) => x * 10));
console.log(arr.filter(() => true), Array.from(arr, (x) => x ?? 0));

const counts = [];
arr.forEach((x, i) => counts.push(i));
for (const [i] of arr.entries()) counts.push(i);
console.log(counts);

arr.length = 5;
arr.push(6);
console.log(arr, Object.keys(arr));`,
    solution: `// length counts the hole. Index 1 doesn't exist, so reading it gives undefined.
// map skips the hole but keeps it. filter skips it, so it disappears. Array.from sees undefined.
// forEach visits 0 and 2; entries() visits every index 0, 1, 2.
// length 5 adds two more holes; push writes index 5.`,
    output: [
      '3 false undefined',
      '[10, empty, 30]',
      '[1, 3] [1, 0, 3]',
      '[0, 2, 0, 1, 2]',
      "[1, empty, 3, empty × 2, 6] ['0', '2', '5']",
    ],
    hints: [
      '`length` is the highest index + 1, holes included.',
      '`map` keeps holes as holes; `filter` and `forEach` skip them; iterators visit every index.',
    ],
    explanation:
      'A hole is a missing index: `in` says `false`, callback methods skip it (with `map` keeping the gap), while iteration (`entries`, `for...of`, `Array.from`) walks every index and reads `undefined`. Growing `length` only adds more holes.',
  },
  {
    id: 'is-sparse',
    kind: 'write',
    title: 'isSparse(arr)',
    level: 'easy',
    prompt:
      'Write `isSparse(arr)` returning `true` if the array has at least one hole (a missing index below `length`), and `false` otherwise. An index holding `undefined` is **not** a hole.',
    starter: `function isSparse(arr) {
  return arr.includes(undefined);
}
`,
    solution: `function isSparse(arr) {
  for (let i = 0; i < arr.length; i++) {
    if (!(i in arr)) return true; // the index doesn't exist at all
  }
  return false;
}
`,
    tests: `test('dense arrays', () => {
  expect(isSparse([1, 2, 3])).toBe(false);
  expect(isSparse([])).toBe(false);
  expect(isSparse([undefined, null])).toBe(false);
});
test('sparse arrays', () => {
  expect(isSparse([1, , 3])).toBe(true);
  expect(isSparse(new Array(2))).toBe(true);
  const arr = ['a'];
  arr[3] = 'd';
  expect(isSparse(arr)).toBe(true);
});`,
    hints: [
      '`includes(undefined)` is `true` for holes *and* real `undefined` values.',
      '`i in arr` is `false` only when index `i` doesn\u2019t exist.',
    ],
    explanation:
      'Holes and `undefined` both read as `undefined`, so value checks can\u2019t tell them apart. The `in` operator checks whether the index exists, which is exactly what makes a hole a hole.',
  },
] satisfies Exercise[];
