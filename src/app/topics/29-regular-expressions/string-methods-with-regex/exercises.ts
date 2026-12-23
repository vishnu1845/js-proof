import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'hashtags',
    kind: 'write',
    title: 'Find the hashtags',
    level: 'easy',
    interview: true,
    prompt:
      'Write `getHashtags(text)`. Return all hashtags without `#`, in small letters, each one only once. A hashtag starts with `#` at the beginning or after a space, and has letters (of any language), digits or `_`.',
    starter: `function getHashtags(text) {
  return text.match(/#\\w+/g);
}
`,
    solution: `function getHashtags(text) {
  const matches = text.matchAll(/(?<=^|\\s)#([\\p{L}\\p{M}\\p{N}_]+)/gu);
  return [...new Set(matches.map((match) => match[1].toLowerCase()))];
}
`,
    tests: `test('finds them', () => {
  expect(getHashtags('I #love #JavaScript')).toEqual(['love', 'javascript']);
});
test('each only once', () => {
  expect(getHashtags('#Goku #goku #GOKU')).toEqual(['goku']);
});
test('other languages', () => {
  expect(getHashtags('#café time')).toEqual(['café']);
});
test('none', () => {
  expect(getHashtags('hello')).toEqual([]);
  expect(getHashtags('mail me a#b')).toEqual([]);
});`,
    hints: [
      'What does `match` give when nothing is found?',
      '`matchAll` gives you the group without the `#`.',
      '`(?<=^|\\s)` means: at the start, or after a space.',
    ],
    explanation:
      '`matchAll` with a group removes the `#`, the lookbehind keeps `a#b` out, and a `Set` removes duplicates.',
  },
] satisfies Exercise[];
