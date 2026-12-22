import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'typeof-ten',
    kind: 'predict',
    title: 'typeof of ten values',
    level: 'medium',
    interview: true,
    prompt: 'What does `typeof` say for each value? One answer per line.',
    starter: `const values = [42, 'hi', true, undefined, null, NaN, [], {}, () => {}, 10n];

for (const value of values) {
  console.log(typeof value);
}`,
    solution: `// 42 number · 'hi' string · true boolean · undefined undefined
// null object (the famous bug) · NaN number · [] object · {} object
// () => {} function · 10n bigint`,
    output: [
      'number',
      'string',
      'boolean',
      'undefined',
      'object',
      'number',
      'object',
      'object',
      'function',
      'bigint',
    ],
    hints: [
      'Two quirks: `null` and functions.',
      'Arrays are objects, and `NaN` ("Not a Number") is still of type number.',
    ],
    explanation:
      '`typeof` returns one of eight strings. `null` reports `object` (an old bug), arrays are objects, `NaN` is a number, and functions get their own `function` answer.',
  },
  {
    id: 'get-type',
    kind: 'write',
    title: 'Write getType()',
    level: 'medium',
    interview: true,
    prompt:
      'Write `getType(value)`, a better `typeof`. It returns `"null"` for `null`, `"array"` for arrays, `"date"` for dates, `"regexp"` for regular expressions, `"map"` and `"set"` for those, and otherwise the same answer as `typeof`.',
    starter: `function getType(value) {
  return typeof value;
}
`,
    solution: `function getType(value) {
  if (value === null) return 'null';
  if (typeof value !== 'object') return typeof value; // primitives and functions
  // '[object Array]' → 'array', '[object Date]' → 'date', '[object Map]' → 'map'…
  const tag = Object.prototype.toString.call(value).slice(8, -1).toLowerCase();
  return ['array', 'date', 'regexp', 'map', 'set'].includes(tag) ? tag : 'object';
}
`,
    tests: `test('null is "null"', () => {
  expect(getType(null)).toBe('null');
});
test('arrays are "array"', () => {
  expect(getType([])).toBe('array');
  expect(getType([1, 2])).toBe('array');
});
test('dates and regular expressions', () => {
  expect(getType(new Date())).toBe('date');
  expect(getType(/ninja/)).toBe('regexp');
});
test('maps and sets', () => {
  expect(getType(new Map())).toBe('map');
  expect(getType(new Set())).toBe('set');
});
test('plain objects stay "object"', () => {
  expect(getType({ name: 'Itachi' })).toBe('object');
});
test('everything else matches typeof', () => {
  expect(getType('Goku')).toBe('string');
  expect(getType(NaN)).toBe('number');
  expect(getType(undefined)).toBe('undefined');
  expect(getType(() => {})).toBe('function');
  expect(getType(10n)).toBe('bigint');
});`,
    hints: [
      "Handle `null` first: `typeof null` is `'object'`.",
      '`Array.isArray`, `instanceof Date`, `instanceof RegExp`, `instanceof Map` and `instanceof Set` each answer one case.',
      "Or use one trick for all: `Object.prototype.toString.call(value)` returns `'[object Array]'`, `'[object Date]'`…",
    ],
    explanation:
      "`typeof` lumps `null`, arrays, dates and more into `'object'`. `Object.prototype.toString.call(value)` reveals the built-in type name, so one line covers every case.",
  },
] satisfies Exercise[];
