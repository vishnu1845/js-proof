import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'circular-at',
    kind: 'write',
    title: 'Wrap-around index',
    level: 'medium',
    interview: true,
    prompt:
      "Write `circularAt(arr, index)` that never goes out of range: indexes wrap around in both directions. For `['a', 'b', 'c']`: index `3` gives `'a'`, `4` gives `'b'`, `-1` gives `'c'`, `-4` gives `'c'`. Return `undefined` for an empty array.",
    starter: `function circularAt(arr, index) {
  return arr.at(index);
}
`,
    solution: `function circularAt(arr, index) {
  if (arr.length === 0) return undefined;
  return arr.at(index % arr.length); // % keeps the sign, and at() handles the negative part
}
`,
    tests: `const ring = ['a', 'b', 'c'];
test('normal indexes', () => {
  expect([circularAt(ring, 0), circularAt(ring, 2)]).toEqual(['a', 'c']);
});
test('wraps forward', () => {
  expect([circularAt(ring, 3), circularAt(ring, 4), circularAt(ring, 302)]).toEqual(['a', 'b', 'c']);
});
test('wraps backward', () => {
  expect([circularAt(ring, -1), circularAt(ring, -3), circularAt(ring, -4)]).toEqual(['c', 'a', 'c']);
});
test('empty array', () => {
  expect(circularAt([], 5)).toBeUndefined();
});`,
    hints: [
      '`index % arr.length` brings any index into the range `-(length − 1)` … `length − 1`.',
      '`at()` already handles the negative part of that range.',
    ],
    explanation:
      'JavaScript\u2019s `%` keeps the sign of the left side, so the remainder lands between `-(n − 1)` and `n − 1`, which is exactly the range `at()` accepts. Combining the two gives wrap-around in both directions without any extra arithmetic.',
  },
  {
    id: 'at-puzzle',
    kind: 'predict',
    title: 'at, brackets and with',
    level: 'medium',
    prompt: 'What does this code log? (A caught error logs its name.)',
    starter: `const forms = ['Base', 'SSJ', 'SSJ2', 'SSJ3'];
forms[-1] = 'Ultra Instinct?';

console.log(forms.at(-1), forms[-1], forms.length);
console.log(forms.at(1.9), forms.at('-2'), forms.at());
console.log(forms.with(-1, 'SSJ God'), forms.at(-1));

try {
  forms.with(4, 'Blue');
} catch (error) {
  console.log(error.name);
}`,
    solution: `// forms[-1] = … creates a property named "-1": not an index, so length stays 4 and at(-1) is still SSJ3.
// at() truncates 1.9 to 1, converts '-2' to -2, and treats a missing index as 0.
// with() returns a copy and accepts negative indexes; out of range it throws a RangeError.`,
    output: [
      'SSJ3 Ultra Instinct? 4',
      'SSJ SSJ2 Base',
      "['Base', 'SSJ', 'SSJ2', 'SSJ God'] SSJ3",
      'RangeError',
    ],
    hints: [
      'Bracket keys become strings; `"-1"` isn\u2019t an array index.',
      '`at` converts its argument to an integer (no argument means 0).',
    ],
    explanation:
      'Only `at` and `with` understand negative positions. Brackets with `-1` just create or read an ordinary property, which doesn\u2019t affect `length`. `at` converts its argument with integer rules, and `with` refuses positions outside the array.',
  },
] satisfies Exercise[];
