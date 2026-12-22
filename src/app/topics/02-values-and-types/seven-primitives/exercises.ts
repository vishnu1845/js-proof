import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'immutable-string',
    kind: 'predict',
    title: 'Can you change a string?',
    level: 'easy',
    interview: true,
    mode: 'script',
    prompt: 'This runs as a classic script (sloppy mode). What does it log?',
    starter: `let name = 'sasuke';
name[0] = 'S';
name.toUpperCase();
console.log(name);

name = name.toUpperCase();
console.log(name);`,
    solution: `// name[0] = 'S' is ignored: strings can't change (sloppy mode doesn't even throw).
// name.toUpperCase() returns a new string, but nobody kept it.
// Only reassigning the variable changes what name holds.`,
    output: ['sasuke', 'SASUKE'],
    hints: [
      'Strings are immutable. What does `toUpperCase()` return, and where does that value go?',
    ],
    explanation:
      'A string never changes. `toUpperCase()` makes a new string, and the first call threw it away. The second line stores the new string back in `name`, so the variable now points at it.',
  },
  {
    id: 'is-primitive',
    kind: 'write',
    title: 'Write isPrimitive()',
    level: 'easy',
    prompt:
      'Write `isPrimitive(value)`. It returns `true` for the seven primitive types (including `null`) and `false` for objects, arrays and functions.',
    starter: `function isPrimitive(value) {
  return typeof value !== 'object';
}
`,
    solution: `function isPrimitive(value) {
  // null is a primitive even though typeof says 'object'; functions are objects
  return value === null || (typeof value !== 'object' && typeof value !== 'function');
}
`,
    tests: `test('strings, numbers and booleans are primitives', () => {
  expect(isPrimitive('Goku')).toBe(true);
  expect(isPrimitive(42)).toBe(true);
  expect(isPrimitive(false)).toBe(true);
});
test('bigint, symbol and undefined are primitives', () => {
  expect(isPrimitive(10n)).toBe(true);
  expect(isPrimitive(Symbol('id'))).toBe(true);
  expect(isPrimitive(undefined)).toBe(true);
});
test('null is a primitive', () => {
  expect(isPrimitive(null)).toBe(true);
});
test('objects and arrays are not', () => {
  expect(isPrimitive({})).toBe(false);
  expect(isPrimitive([1, 2])).toBe(false);
});
test('functions are objects too', () => {
  expect(isPrimitive(() => {})).toBe(false);
});`,
    hints: [
      "`typeof null` is `'object'`, so handle `null` on its own first.",
      "`typeof` gives `'function'` for functions, and functions are objects.",
    ],
    explanation:
      "Two exceptions make `typeof` alone wrong here: `null` reports `'object'` but is a primitive, and functions report `'function'` but are objects.",
  },
] satisfies Exercise[];
