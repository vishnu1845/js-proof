import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'safe-preview',
    kind: 'write',
    title: 'A preview that never breaks emoji',
    level: 'medium',
    prompt:
      'Write `preview(text, max)` that returns the first `max` **code points** of `text` (not code units), so an emoji is never cut in half. The result must always be well-formed.',
    starter: `function preview(text, max) {
  return text.slice(0, max);
}
`,
    solution: `function preview(text, max) {
  return [...text].slice(0, max).join(''); // cut by code points, not code units
}
`,
    tests: `test('plain text', () => {
  expect(preview('Rasengan', 4)).toBe('Rase');
});
test('emoji are counted as one and never cut', () => {
  expect(preview('👍👍👍', 2)).toBe('👍👍');
  expect(preview('a👍b', 2)).toBe('a👍');
});
test('always well-formed', () => {
  for (let max = 0; max <= 4; max++) {
    expect(preview('x👍y👍', max).isWellFormed()).toBe(true);
  }
});
test('short text stays whole', () => {
  expect(preview('Hi', 10)).toBe('Hi');
});`,
    hints: ['`slice` counts code units. Spread the string into code points first: `[...text]`.'],
    explanation:
      'Spreading a string iterates by code point, so each emoji is one array item. Slicing the array and joining it back can\u2019t leave half a surrogate pair behind.',
  },
  {
    id: 'well-formed-puzzle',
    kind: 'predict',
    title: 'Lone surrogates',
    level: 'hard',
    prompt: 'What does this code log? (A caught error logs its name.)',
    starter: `const ok = 'Naruto 🍥';
const half = ok.slice(0, -1);

console.log([ok.length, half.length]);
console.log([ok.isWellFormed(), half.isWellFormed()]);
console.log(half.toWellFormed().length);

try {
  encodeURIComponent(half);
  console.log('encoded');
} catch (error) {
  console.log(error.name);
}`,
    solution: `// 'Naruto ' is 7 code units, the emoji 2: 9. slice(0, -1) drops the low surrogate: 8.
// The cut string has a lone high surrogate. toWellFormed swaps it for one U+FFFD: still 8.
// encodeURIComponent refuses lone surrogates: URIError.`,
    output: ['[9, 8]', '[true, false]', '8', 'URIError'],
    hints: [
      'The emoji is two code units; `slice(0, -1)` removes only one.',
      '`toWellFormed` replaces each lone surrogate with one character.',
    ],
    explanation:
      'Cutting by code units left half the emoji behind, which is a lone surrogate. `toWellFormed` swaps it for `�` (one code unit, so the length stays 8), and `encodeURIComponent` throws for the broken version.',
  },
] satisfies Exercise[];
