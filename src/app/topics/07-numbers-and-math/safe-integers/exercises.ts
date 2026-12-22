import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'unsafe-ids',
    kind: 'predict',
    title: 'IDs that collide',
    level: 'hard',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const json = '{"a": 9007199254740993, "b": 9007199254740992, "c": "9007199254740993"}';
const ids = JSON.parse(json);

console.log(ids.a === ids.b);
console.log([Number.isSafeInteger(ids.a), typeof ids.c]);
console.log(BigInt(ids.c) - BigInt(ids.b));`,
    solution: `// 9007199254740993 can't be stored: it becomes ...992, the same double as b.
// ids.a is 2^53: not safe. c stayed a string, so BigInt can read it exactly: 1n.`,
    output: ['true', "[false, 'string']", '1n'],
    hints: ['Numbers above 2⁵³ are rounded when parsed.', 'A string keeps every digit.'],
    explanation:
      'JSON numbers become doubles, so two IDs one apart collapse into the same value. The string version keeps all digits, and `BigInt` can then do exact maths on it.',
  },
  {
    id: 'to-safe-number',
    kind: 'write',
    title: 'Refuse unsafe integers',
    level: 'medium',
    prompt:
      'Write `toSafeNumber(text)` that converts a string of digits to a number, but throws a `RangeError` if the value isn\u2019t a safe integer. Hint: convert to `BigInt` first to compare exactly.',
    starter: `function toSafeNumber(text) {
  return Number(text);
}
`,
    solution: `function toSafeNumber(text) {
  const exact = BigInt(text); // every digit kept
  if (exact > BigInt(Number.MAX_SAFE_INTEGER) || exact < BigInt(Number.MIN_SAFE_INTEGER)) {
    throw new RangeError(\`\${text} is not a safe integer\`);
  }
  return Number(exact);
}
`,
    tests: `test('normal numbers convert', () => {
  expect(toSafeNumber('42')).toBe(42);
  expect(toSafeNumber('-7')).toBe(-7);
});
test('the limit itself is fine', () => {
  expect(toSafeNumber('9007199254740991')).toBe(Number.MAX_SAFE_INTEGER);
});
test('one past the limit throws a RangeError', () => {
  expect(() => toSafeNumber('9007199254740992')).toThrow(RangeError);
  expect(() => toSafeNumber('-9007199254740992')).toThrow(RangeError);
});
test('a huge ID throws', () => {
  expect(() => toSafeNumber('123456789012345678901')).toThrow(RangeError);
});`,
    hints: [
      '`Number(text)` already rounds, so check before converting.',
      '`BigInt(text)` is exact; compare it with `BigInt(Number.MAX_SAFE_INTEGER)`.',
    ],
    explanation:
      "Checking `Number.isSafeInteger(Number(text))` almost works, but `'9007199254740992'` rounds to 2⁵³ and some larger values could round back into range. Comparing as `BigInt` sees the exact value.",
  },
] satisfies Exercise[];
