import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'emoji-length',
    kind: 'predict',
    title: 'How long is an emoji?',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const thumbs = '👍';
const text = 'Hi👍';

console.log([thumbs.length, [...thumbs].length]);
console.log([text.length, [...text].length, text.slice(0, 3).length]);
console.log([...text]);
console.log(text.split('').length);`,
    solution: `// 👍 is one code point, two UTF-16 code units.
// 'Hi👍' has 4 code units and 3 code points; slice(0, 3) keeps H, i and half the emoji (3 units).
// Spread keeps the emoji whole; split('') cuts it into two halves (4 pieces).`,
    output: ['[2, 1]', '[4, 3, 3]', "['H', 'i', '👍']", '4'],
    hints: [
      "`length`, `slice` and `split('')` work on UTF-16 code units.",
      'Spread (`[...str]`) iterates by code point.',
    ],
    explanation:
      "The emoji needs a surrogate pair, so it counts as 2 for `length` and gets split by `split('')`. Iteration understands surrogate pairs and keeps it whole.",
  },
  {
    id: 'is-palindrome',
    kind: 'write',
    title: 'isPalindrome, Unicode-safe',
    level: 'medium',
    interview: true,
    prompt:
      "Write `isPalindrome(text)` that ignores case, spaces and punctuation (keep only letters and digits) and works with emoji too: `'A man, a plan, a canal: Panama'` and `'🙂a🙂'` are palindromes.",
    starter: `function isPalindrome(text) {
  return text === text.split('').reverse().join('');
}
`,
    solution: `function isPalindrome(text) {
  // keep letters, digits and emoji; drop spaces and punctuation
  const chars = [...text.toLowerCase()].filter((c) => /[\\p{L}\\p{N}\\p{Extended_Pictographic}]/u.test(c));
  return chars.join('') === chars.toReversed().join('');
}
`,
    tests: `test('a classic sentence', () => {
  expect(isPalindrome('A man, a plan, a canal: Panama')).toBe(true);
});
test('simple words', () => {
  expect(isPalindrome('racecar')).toBe(true);
  expect(isPalindrome('Naruto')).toBe(false);
});
test('emoji stay whole', () => {
  expect(isPalindrome('🙂a🙂')).toBe(true);
  expect(isPalindrome('👍b👎')).toBe(false);
});
test('empty text is a palindrome', () => {
  expect(isPalindrome('')).toBe(true);
});`,
    hints: [
      "`split('')` cuts emoji in half; `[...text]` keeps them whole.",
      'Keep only letters, digits and emoji, for example with the Unicode regex `/[\\p{L}\\p{N}\\p{Extended_Pictographic}]/u`.',
      'Compare the characters with a reversed copy.',
    ],
    explanation:
      "Reversing with `split('')` swaps the two halves of each emoji, producing broken characters. Spreading into code points, filtering, then comparing with a reversed copy handles text and emoji. (Multi-code-point emoji like flags would need `Intl.Segmenter`.)",
  },
] satisfies Exercise[];
