import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'naruto-object',
    kind: 'write',
    title: 'Naruto in text, 9000 in maths',
    level: 'medium',
    interview: true,
    prompt:
      'Create an object `naruto` that becomes `"Naruto"` when used as text (template literals, `String()`) and `9000` when used as a number (`*`, `-`, `+naruto`, `Number()`).',
    starter: `const naruto = {};
`,
    solution: `const naruto = {
  [Symbol.toPrimitive](hint) {
    return hint === 'string' ? 'Naruto' : 9000;
  },
};
`,
    tests: `test('a template literal gives "Naruto"', () => {
  expect(\`\${naruto}\`).toBe('Naruto');
});
test('String() gives "Naruto"', () => {
  expect(String(naruto)).toBe('Naruto');
});
test('maths uses 9000', () => {
  expect(naruto * 2).toBe(18000);
  expect(naruto - 1).toBe(8999);
});
test('unary + and Number() give 9000', () => {
  expect(+naruto).toBe(9000);
  expect(Number(naruto)).toBe(9000);
});`,
    hints: [
      'Either give the object `toString()` and `valueOf()` methods, or one `[Symbol.toPrimitive](hint)` method.',
      "With `Symbol.toPrimitive`, return `'Naruto'` when `hint === 'string'` and `9000` otherwise.",
    ],
    explanation:
      "Text conversions ask with the `'string'` hint and maths asks with `'number'`. `Symbol.toPrimitive` sees the hint directly; `toString()` plus `valueOf()` would work too, because each hint tries them in a different order.",
  },
  {
    id: 'array-plus-array',
    kind: 'predict',
    title: 'Arrays meet +',
    level: 'medium',
    prompt: 'What does this code log? Strings show with quotes inside the array.',
    starter: `console.log([[1, 2] + [3], [] + [], [5] * 2, [1, 2] * 2]);`,
    solution: `// Arrays become strings by joining their items with commas:
// '1,2' + '3' → '1,23'; '' + '' → ''; '5' * 2 → 10; '1,2' * 2 → NaN`,
    output: ["['1,23', '', 10, NaN]"],
    hints: [
      'An array turns into a primitive through `toString()`, which joins its items with commas.',
    ],
    explanation:
      "Arrays have no useful `valueOf`, so ToPrimitive uses `toString()`: `[1, 2]` is `'1,2'`, `[]` is `''`. Then `+` joins strings, and `*` turns them into numbers (`'5'` → 5, `'1,2'` → NaN).",
  },
] satisfies Exercise[];
