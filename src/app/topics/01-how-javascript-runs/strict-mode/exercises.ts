import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'sloppy-vs-strict-assignment',
    kind: 'predict',
    title: 'The forgotten let',
    level: 'easy',
    interview: true,
    mode: 'script',
    prompt:
      'This runs as a classic script: the first function is sloppy, the second is strict. What does it log?',
    starter: `function sloppy() {
  score = 10;
}
sloppy();
console.log(score);

function strict() {
  'use strict';
  try {
    total = 10;
  } catch (error) {
    console.log(error.name);
  }
}
strict();`,
    solution: `// Sloppy mode: score = 10 silently creates a global variable, so it logs 10.
// Strict mode: total = 10 has no declaration anywhere, so it throws a ReferenceError.`,
    output: ['10', 'ReferenceError'],
    hints: [
      'Neither `score` nor `total` is declared with `let`, `const` or `var`. What does each mode do about that?',
    ],
    explanation:
      'Sloppy code turns an assignment to an undeclared name into a new global variable. Strict code throws a `ReferenceError` instead, which catches the typo right away.',
  },
  {
    id: 'strict-this',
    kind: 'predict',
    title: 'this in a plain call',
    level: 'medium',
    mode: 'script',
    prompt: 'This runs as a classic script. What does it log?',
    starter: `function whoAmI() {
  return typeof this;
}

function whoAmIStrict() {
  'use strict';
  return typeof this;
}

console.log(whoAmI());
console.log(whoAmIStrict());`,
    solution: `// Sloppy: a plain call gets the global object as this: 'object'.
// Strict: a plain call gets undefined: 'undefined'.`,
    output: ['object', 'undefined'],
    hints: ['Both are called on their own, not as `something.whoAmI()`.'],
    explanation:
      'In a plain call, sloppy mode replaces a missing `this` with the global object. Strict mode leaves it `undefined`, so code can\u2019t touch globals by accident.',
  },
  {
    id: 'fix-frozen-update',
    kind: 'fix',
    title: 'Fix rename()',
    level: 'medium',
    prompt:
      '`rename(hero, name)` should return a hero with the new name, without changing the original. The heroes are frozen objects, and this module is strict, so the current code throws. Fix it.',
    starter: `function rename(hero, name) {
  hero.name = name;
  return hero;
}
`,
    solution: `function rename(hero, name) {
  // a frozen object can't change: return a new object instead
  return { ...hero, name };
}
`,
    tests: `test('returns a hero with the new name', () => {
  const goku = Object.freeze({ name: 'Kakarot', race: 'Saiyan' });
  expect(rename(goku, 'Goku').name).toBe('Goku');
});
test('keeps the other fields', () => {
  const goku = Object.freeze({ name: 'Kakarot', race: 'Saiyan' });
  expect(rename(goku, 'Goku').race).toBe('Saiyan');
});
test('does not touch the original', () => {
  const goku = Object.freeze({ name: 'Kakarot', race: 'Saiyan' });
  rename(goku, 'Goku');
  expect(goku.name).toBe('Kakarot');
});`,
    hints: [
      'Run it: what error do you get when you assign to a frozen object in strict code?',
      'Instead of changing `hero`, build a new object: spread `...hero`, then set `name`.',
    ],
    explanation:
      'In strict code, writing to a frozen object throws a `TypeError` instead of failing silently. Copying with `{ ...hero, name }` makes a new object, so the original stays as it was.',
  },
] satisfies Exercise[];
