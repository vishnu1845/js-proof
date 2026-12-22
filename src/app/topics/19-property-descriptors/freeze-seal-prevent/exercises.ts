import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'frozen-strict-puzzle',
    kind: 'predict',
    title: 'Writing to a frozen object in strict mode',
    level: 'medium',
    interview: true,
    prompt:
      'What does this code log? (It runs as a module, so it\u2019s strict mode. A caught error logs its name.)',
    starter: `const config = Object.freeze({ village: 'Leaf', ninjas: ['Neji', 'Lee'] });
const locked = Object.preventExtensions({ rank: 'genin' });

const attempt = (label, action) => {
  try {
    action();
    console.log(label, 'ok');
  } catch (error) {
    console.log(label, error.name);
  }
};

attempt('A', () => { config.village = 'Sand'; });
attempt('B', () => config.ninjas.push('Tenten'));
attempt('C', () => { locked.rank = 'chunin'; });
attempt('D', () => { delete locked.rank; });
attempt('E', () => { locked.team = 'Guy'; });

console.log(config.ninjas.length, Object.isFrozen(locked), { ...config }.village);`,
    solution: `// A: frozen property → TypeError. B: the nested array isn't frozen → ok.
// C: preventExtensions allows changing… D: …and deleting. E: but not adding → TypeError.
// locked is now empty and non-extensible, so it counts as frozen. Spread makes a normal copy.`,
    output: ['A TypeError', 'B ok', 'C ok', 'D ok', 'E TypeError', '3 true Leaf'],
    hints: [
      'Freezing is shallow: the array inside is still a normal array.',
      '`preventExtensions` only blocks new properties.',
      'An object with no properties and no way to add any is trivially frozen.',
    ],
    explanation:
      'Strict code turns every blocked write into a `TypeError`. `freeze` locks only the top level, so the nested array accepts `push`. `preventExtensions` allows changes and deletes, and once the last property is gone the object is technically frozen too.',
  },
  {
    id: 'lock-level',
    kind: 'write',
    title: 'lockLevel(obj)',
    level: 'easy',
    prompt:
      "Write `lockLevel(obj)` that returns `'frozen'`, `'sealed'`, `'non-extensible'` or `'open'`, checking the strongest level first.",
    starter: `function lockLevel(obj) {
  if (Object.isExtensible(obj)) return 'open';
  return 'frozen';
}
`,
    solution: `function lockLevel(obj) {
  if (Object.isFrozen(obj)) return 'frozen'; // strongest first: frozen is also sealed
  if (Object.isSealed(obj)) return 'sealed';
  if (!Object.isExtensible(obj)) return 'non-extensible';
  return 'open';
}
`,
    tests: `test('each level', () => {
  expect(lockLevel({ a: 1 })).toBe('open');
  expect(lockLevel(Object.preventExtensions({ a: 1 }))).toBe('non-extensible');
  expect(lockLevel(Object.seal({ a: 1 }))).toBe('sealed');
  expect(lockLevel(Object.freeze({ a: 1 }))).toBe('frozen');
});
test('arrays and built-ins', () => {
  expect(lockLevel(Object.freeze(['Neji']))).toBe('frozen');
  expect(lockLevel(Math)).toBe('open');
});`,
    hints: [
      'A frozen object is also sealed and non-extensible, so check frozen first.',
      'Use `Object.isFrozen`, `Object.isSealed` and `Object.isExtensible`.',
    ],
    explanation:
      'The levels are nested: every frozen object is sealed, and every sealed object is non-extensible. Testing from strongest to weakest returns the most specific answer.',
  },
] satisfies Exercise[];
