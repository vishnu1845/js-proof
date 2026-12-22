import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'coercion-basics',
    kind: 'predict',
    title: 'Plus vs times',
    level: 'easy',
    interview: true,
    prompt: 'What does this code log?',
    starter: `console.log('3' + 4);
console.log('3' * 4);
console.log('10' - '4');
console.log(1 + 2 + '3');`,
    solution: `// '3' + 4: + with a string joins text: '34'
// '3' * 4: * needs numbers: 12
// '10' - '4': - needs numbers: 6
// 1 + 2 + '3': left to right: 3, then 3 + '3' joins: '33'`,
    output: ['34', '12', '6', '33'],
    hints: [
      '`+` joins text as soon as one side is a string. `*` and `-` always work with numbers.',
      "Expressions run from left to right: `1 + 2` happens before `+ '3'`.",
    ],
    explanation:
      '`+` is both addition and string joining; if either side is a string, it joins. `-`, `*` and `/` only do maths, so they turn strings into numbers first.',
  },
  {
    id: 'parse-age',
    kind: 'write',
    title: 'Read an age from a form',
    level: 'easy',
    prompt:
      'Form fields always give you strings. Write `parseAge(text)` that returns the age as a number, or `null` when the text is not a whole number from 0 to 150. Spaces around the number are fine.',
    starter: `function parseAge(text) {
  return text;
}
`,
    solution: `function parseAge(text) {
  const age = Number(text.trim());
  if (text.trim() === '' || !Number.isInteger(age) || age < 0 || age > 150) return null;
  return age;
}
`,
    tests: `test('"42" becomes the number 42', () => {
  expect(parseAge('42')).toBe(42);
});
test('spaces around the number are fine', () => {
  expect(parseAge(' 7 ')).toBe(7);
});
test('text that is not a number gives null', () => {
  expect(parseAge('Naruto')).toBeNull();
});
test('an empty field gives null, not 0', () => {
  expect(parseAge('')).toBeNull();
  expect(parseAge('   ')).toBeNull();
});
test('decimals and out-of-range ages give null', () => {
  expect(parseAge('12.5')).toBeNull();
  expect(parseAge('-1')).toBeNull();
  expect(parseAge('200')).toBeNull();
});`,
    hints: [
      "`Number('42')` is `42`, but `Number('')` is `0`: check for an empty string first.",
      '`Number.isInteger(value)` is `true` only for whole numbers (and `false` for `NaN`).',
    ],
    explanation:
      "Input arrives as text, so convert it on purpose with `Number()` and then check the result. Watch for `Number('')`, which is `0`, not `NaN`.",
  },
] satisfies Exercise[];
