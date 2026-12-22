import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'truncate',
    kind: 'write',
    title: 'Truncate with an ellipsis',
    level: 'medium',
    interview: true,
    prompt:
      "Write `truncate(text, max)` that returns `text` unchanged if it has at most `max` characters, otherwise cuts it so that the result, **including** a final `'…'`, is exactly `max` characters long. Assume `max` is at least 1.",
    starter: `function truncate(text, max) {
  return text.substring(0, max) + '…';
}
`,
    solution: `function truncate(text, max) {
  if (text.length <= max) return text;
  return text.slice(0, max - 1) + '…'; // leave room for the ellipsis
}
`,
    tests: `test('short text is unchanged', () => {
  expect(truncate('Naruto', 10)).toBe('Naruto');
  expect(truncate('Naruto', 6)).toBe('Naruto');
});
test('long text is cut to max characters', () => {
  expect(truncate('Uzumaki Naruto', 8)).toBe('Uzumaki…');
  expect(truncate('Uzumaki Naruto', 8)).toHaveLength(8);
});
test('max of 1', () => {
  expect(truncate('Sasuke', 1)).toBe('…');
});`,
    hints: [
      'Return early when the text already fits.',
      "Otherwise keep `max - 1` characters with `slice(0, max - 1)` and add `'…'`.",
    ],
    explanation:
      'The ellipsis is one character, so the kept part has `max - 1` characters. The early return avoids adding `…` to text that already fits.',
  },
  {
    id: 'slice-vs-substring',
    kind: 'predict',
    title: 'slice vs substring vs at',
    level: 'medium',
    prompt: 'What does this code log?',
    starter: `const s = 'Sharingan';

console.log([s.slice(-3), s.substring(-3), s.slice(5, 2), s.substring(5, 2)]);
console.log([s.at(-1), s[-1], s.at(100), s.charAt(100)]);
console.log([s.slice(2, 2), s.slice(0, -1).length]);`,
    solution: `// slice(-3): last 3 = 'gan'. substring(-3): -3 becomes 0, so the whole string.
// slice(5, 2): start after end → ''. substring swaps to (2, 5): 'ari'.
// at(-1) is the last character; s[-1] looks for a property "-1": undefined.
// at(100) is undefined; charAt(100) is ''. slice(2, 2) is empty; slice(0, -1) drops one character: 8.`,
    output: ["['gan', 'Sharingan', '', 'ari']", "['n', undefined, undefined, '']", "['', 8]"],
    hints: [
      '`slice` counts negatives from the end; `substring` treats them as 0.',
      '`substring` swaps its arguments when the first is bigger.',
    ],
    explanation:
      '`slice` and `at` understand negative positions; `substring` and bracket access don\u2019t. `substring` also silently swaps reversed arguments, while `slice` returns an empty string.',
  },
] satisfies Exercise[];
