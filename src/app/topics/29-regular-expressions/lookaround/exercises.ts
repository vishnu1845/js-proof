import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'format-commas',
    kind: 'write',
    title: 'Commas with a regex',
    level: 'medium',
    interview: true,
    prompt:
      'Write `addCommas(text)` for numbers as text. Put a comma between groups of three digits in the part **before** the dot. The part after the dot stays as it is. A minus sign is allowed.',
    starter: `function addCommas(text) {
  return text.replace(/(\\d{3})/g, '$1,');
}
`,
    solution: `function addCommas(text) {
  const [whole, decimals] = text.split('.');
  const grouped = whole.replace(/\\B(?=(\\d{3})+$)/g, ',');
  return decimals === undefined ? grouped : \`\${grouped}.\${decimals}\`;
}
`,
    tests: `test('groups of three from the right', () => {
  expect(addCommas('1234567')).toBe('1,234,567');
  expect(addCommas('123456')).toBe('123,456');
  expect(addCommas('12')).toBe('12');
});
test('decimals stay', () => {
  expect(addCommas('1234.56789')).toBe('1,234.56789');
});
test('negative numbers', () => {
  expect(addCommas('-1234567')).toBe('-1,234,567');
  expect(addCommas('-123')).toBe('-123');
});`,
    hints: [
      'Counting from the left goes wrong. You need "followed by groups of three until the end".',
      'Handle the part before the dot on its own.',
      'Why does `-123` not become `-,123`? Because `\\B` needs a digit, or no digit, on **both** sides.',
    ],
    explanation:
      'The lookahead finds the right places without taking any digit, so the comma is put between them. Splitting at the dot first keeps the pattern simple.',
  },
] satisfies Exercise[];
