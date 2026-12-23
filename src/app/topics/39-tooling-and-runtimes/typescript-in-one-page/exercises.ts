import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'check-shape',
    kind: 'write',
    title: 'Check data at the border',
    level: 'medium',
    interview: true,
    prompt:
      "Write `check(schema, data)`. `schema` is an object like `{ name: 'string', power: 'number', nick: 'string?' }`. A `?` at the end means: may be missing (or `undefined`). Return a list of errors in the order of the schema, for example `['power: expected number, got string']`. For a missing required value: `got undefined`. For `null` say `got null`, for arrays `got array`. `'array'` is also a valid type.",
    starter: `function check(schema, data) {
  return Object.keys(schema).filter((key) => typeof data[key] !== schema[key]);
}
`,
    solution: `function typeOf(value) {
  if (value === null) return 'null';
  return Array.isArray(value) ? 'array' : typeof value;
}

function check(schema, data) {
  const errors = [];
  for (const [key, rule] of Object.entries(schema)) {
    const optional = rule.endsWith('?');
    const expected = optional ? rule.slice(0, -1) : rule;
    const actual = typeOf(data[key]);

    if (optional && actual === 'undefined') continue;
    if (actual !== expected) errors.push(\`\${key}: expected \${expected}, got \${actual}\`);
  }
  return errors;
}
`,
    tests: `const schema = { name: 'string', power: 'number', nick: 'string?', items: 'array' };
test('good data', () => {
  expect(check(schema, { name: 'Goku', power: 9001, items: [] })).toEqual([]);
  expect(check(schema, { name: 'Goku', power: 9001, nick: 'Kakarot', items: [1] })).toEqual([]);
});
test('wrong types', () => {
  expect(check(schema, { name: 'Goku', power: '9001', items: {} })).toEqual([
    'power: expected number, got string',
    'items: expected array, got object',
  ]);
});
test('missing, null and optional', () => {
  expect(check(schema, { name: null, nick: 5, items: [] })).toEqual([
    'name: expected string, got null',
    'power: expected number, got undefined',
    'nick: expected string, got number',
  ]);
});`,
    hints: [
      "`typeof null` and `typeof []` are both `'object'`. Write a small `typeOf` first.",
      'Cut off the `?` and remember that it was there.',
    ],
    explanation:
      'This is a tiny Zod. TypeScript protects you inside your program, and such a check protects the door.',
  },
] satisfies Exercise[];
