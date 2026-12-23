import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'byte-length',
    kind: 'write',
    title: 'Fit into 20 bytes',
    level: 'medium',
    prompt:
      'Write `cutToBytes(text, max)`. Return the longest beginning of `text` that needs at most `max` bytes in UTF-8. Never cut a character (or an emoji) in half.',
    starter: `function cutToBytes(text, max) {
  return text.slice(0, max);
}
`,
    solution: `function cutToBytes(text, max) {
  const encoder = new TextEncoder();
  let result = '';
  let size = 0;

  for (const char of text) {
    size += encoder.encode(char).length;
    if (size > max) break;
    result += char;
  }
  return result;
}
`,
    tests: `test('simple letters', () => {
  expect(cutToBytes('naruto', 3)).toBe('nar');
  expect(cutToBytes('naruto', 100)).toBe('naruto');
});
test('letters with more bytes', () => {
  expect(cutToBytes('éé', 3)).toBe('é');
  expect(cutToBytes('₹5', 3)).toBe('₹');
});
test('never half an emoji', () => {
  expect(cutToBytes('a😀b', 4)).toBe('a');
  expect(cutToBytes('a😀b', 5)).toBe('a😀');
});`,
    hints: [
      '`for...of` goes through a text character by character, and an emoji stays whole.',
      "Add up the bytes of each character and stop before it's too much.",
    ],
    explanation:
      '`slice` counts UTF-16 units, not bytes. Going character by character with the real byte size is slower, but always right.',
  },
] satisfies Exercise[];
