import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'const-object-change',
    kind: 'predict',
    title: 'What can a const do?',
    level: 'easy',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const ninja = { name: 'Itachi', village: 'Leaf' };
ninja.village = 'Akatsuki';
ninja.rank = 'S';

console.log(ninja.village, ninja.rank);

try {
  ninja = { name: 'Kisame' };
} catch (error) {
  console.log(error.name);
}`,
    solution: `// Changing and adding properties is fine: the object can change.
// Pointing ninja at a different object is not: TypeError.`,
    output: ['Akatsuki S', 'TypeError'],
    hints: ['`const` stops reassigning the variable. Does it stop changing the object?'],
    explanation:
      '`const` only locks which object `ninja` points to. The object\u2019s properties can still be changed and added; assigning a new object to `ninja` throws a `TypeError`.',
  },
  {
    id: 'deep-freeze',
    kind: 'write',
    title: 'Write deepFreeze()',
    level: 'medium',
    interview: true,
    prompt:
      'Write `deepFreeze(obj)`. It freezes `obj` **and** every object or array nested inside it (at any depth), then returns `obj`.',
    starter: `function deepFreeze(obj) {
  return Object.freeze(obj);
}
`,
    solution: `function deepFreeze(obj) {
  for (const value of Object.values(obj)) {
    if (typeof value === 'object' && value !== null) deepFreeze(value);
  }
  return Object.freeze(obj);
}
`,
    tests: `test('freezes the object itself', () => {
  expect(Object.isFrozen(deepFreeze({ a: 1 }))).toBe(true);
});
test('freezes nested objects and arrays', () => {
  const squad = deepFreeze({ leader: { name: 'Kakashi' }, members: ['Naruto'] });
  expect(Object.isFrozen(squad.leader)).toBe(true);
  expect(Object.isFrozen(squad.members)).toBe(true);
});
test('freezes deeply nested objects', () => {
  const data = deepFreeze({ a: { b: { c: { d: 1 } } } });
  expect(Object.isFrozen(data.a.b.c)).toBe(true);
});
test('returns the same object', () => {
  const settings = { theme: 'dark' };
  expect(deepFreeze(settings)).toBe(settings);
});
test('null values are fine', () => {
  expect(() => deepFreeze({ empty: null })).not.toThrow();
});`,
    hints: [
      'Loop over `Object.values(obj)`. For each value that is an object (and not `null`), call `deepFreeze` on it.',
      "`typeof null` is `'object'` too, so skip `null`: `Object.values(null)` would throw.",
      'Freeze `obj` itself at the end and return it.',
    ],
    explanation:
      '`Object.freeze` only locks one level. Walking the values and freezing each nested object (recursively) locks the whole tree. Arrays are objects, so they get frozen too.',
  },
] satisfies Exercise[];
