import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'to-camel-case',
    kind: 'write',
    title: 'Write toCamelCase()',
    level: 'medium',
    prompt:
      'Write `toCamelCase(text)` that turns words separated by spaces, hyphens or underscores into a camelCase name: `"user first name"` → `"userFirstName"`, `"MAX-RETRY_count"` → `"maxRetryCount"`.',
    starter: `function toCamelCase(text) {
  return text;
}
`,
    solution: `function toCamelCase(text) {
  const words = text.split(/[\\s_-]+/).filter(Boolean).map((word) => word.toLowerCase());
  return words
    .map((word, i) => (i === 0 ? word : word[0].toUpperCase() + word.slice(1)))
    .join('');
}
`,
    tests: `test('joins words with spaces', () => {
  expect(toCamelCase('user first name')).toBe('userFirstName');
});
test('handles hyphens and underscores', () => {
  expect(toCamelCase('max-retry_count')).toBe('maxRetryCount');
});
test('lowercases the rest of each word', () => {
  expect(toCamelCase('MAX-RETRY_count')).toBe('maxRetryCount');
});
test('ignores extra separators', () => {
  expect(toCamelCase('  is   logged__in ')).toBe('isLoggedIn');
});
test('a single word is just lowercased', () => {
  expect(toCamelCase('Hokage')).toBe('hokage');
});`,
    hints: [
      'Split on any run of spaces, hyphens or underscores: `text.split(/[\\s_-]+/)`, then drop empty strings.',
      'Lowercase every word; then capitalise the first letter of every word except the first.',
      "`word[0].toUpperCase() + word.slice(1)` capitalises one word. `join('')` glues them.",
    ],
    explanation:
      'camelCase starts lowercase and capitalises each following word. Splitting on separators, normalising the case and rebuilding the words covers every input format.',
  },
  {
    id: 'case-sensitive',
    kind: 'predict',
    title: 'Same letters, different names',
    level: 'easy',
    prompt: 'What does this code log?',
    starter: `let level = 1;
let Level = 2;
level += Level;

console.log(level, Level);
console.log(typeof LEVEL);`,
    solution: `// level and Level are different variables: level becomes 1 + 2 = 3.
// LEVEL was never declared, so typeof gives 'undefined'.`,
    output: ['3 2', 'undefined'],
    hints: ['JavaScript names are case-sensitive.'],
    explanation:
      '`level`, `Level` and `LEVEL` are three different names. Only the first two were declared; `typeof` on an undeclared name gives `undefined`.',
  },
] satisfies Exercise[];
