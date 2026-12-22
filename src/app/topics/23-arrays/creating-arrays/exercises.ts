import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'range',
    kind: 'write',
    title: 'range(start, end, step)',
    level: 'easy',
    interview: true,
    prompt:
      'Write `range(start, end, step = 1)` returning the numbers from `start` up to but **not including** `end`, counting by `step`: `range(0, 5)` is `[0, 1, 2, 3, 4]`, `range(0, 10, 3)` is `[0, 3, 6, 9]`. A negative `step` counts down (`range(5, 0, -2)` is `[5, 3, 1]`). If the range is empty, return `[]`. Use `Array.from`.',
    starter: `function range(start, end, step = 1) {
  return new Array(end - start);
}
`,
    solution: `function range(start, end, step = 1) {
  const length = Math.max(0, Math.ceil((end - start) / step));
  return Array.from({ length }, (_, i) => start + i * step);
}
`,
    tests: `test('counts up', () => {
  expect(range(0, 5)).toEqual([0, 1, 2, 3, 4]);
  expect(range(0, 10, 3)).toEqual([0, 3, 6, 9]);
  expect(range(2, 4)).toEqual([2, 3]);
});
test('counts down', () => {
  expect(range(5, 0, -2)).toEqual([5, 3, 1]);
  expect(range(3, 0, -1)).toEqual([3, 2, 1]);
});
test('empty ranges', () => {
  expect(range(5, 5)).toEqual([]);
  expect(range(5, 0)).toEqual([]);
});`,
    hints: [
      'The number of items is `Math.ceil((end - start) / step)`, but never below `0`.',
      '`Array.from({ length }, (_, i) => start + i * step)` builds them.',
    ],
    explanation:
      '`Array.from` with a `{ length }` object and a map function is the idiomatic "generate n values" tool. Working out the length first handles both directions, and `Math.max(0, …)` turns impossible ranges into an empty array.',
  },
  {
    id: 'constructor-puzzle',
    kind: 'predict',
    title: 'new Array surprises',
    level: 'medium',
    prompt: 'What does this code log? (A caught error logs its name.)',
    starter: `const a = new Array(2);
const b = new Array(2, 3);
const c = new Array('2');
const d = Array.of(2);
const e = Array.from({ length: 2 });
const f = Array.from({ length: 2, 0: 'Goku', 1: 'Gohan' }, (name) => name.toUpperCase());

console.log(a, b, c, d);
console.log(e, f, a.length === e.length);

try {
  new Array(-1);
} catch (error) {
  console.log(error.name);
}`,
    solution: `// One number = a length: two empty slots. Two numbers = items. A string = an item.
// Array.of always means items. Array.from fills real undefined values (not holes),
// and reads indexes from array-likes. A negative length is a RangeError.`,
    output: [
      "[empty × 2] [2, 3] ['2'] [2]",
      "[undefined, undefined] ['GOKU', 'GOHAN'] true",
      'RangeError',
    ],
    hints: [
      'A single numeric argument to `new Array` is treated as a length.',
      '`Array.from` reads every index from 0 to length − 1, so missing ones become real `undefined` values.',
    ],
    explanation:
      '`new Array` is ambiguous: one number means length, anything else means items. `Array.of` removes the ambiguity, and `Array.from` reads an array-like index by index, producing actual `undefined` values instead of holes.',
  },
] satisfies Exercise[];
