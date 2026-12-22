import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'precedence-puzzle',
    kind: 'predict',
    title: 'Precedence puzzles',
    level: 'hard',
    interview: true,
    prompt: 'What does this code log?',
    starter: `console.log([1 + 2 * 3 ** 2, (1 + 2) * 3 ** 2]);
console.log([!0 + 1, typeof null + 1, -3 % 2 + 1]);
console.log([false && true || 'A', null ?? (0 || 'B')]);
let x = 1;
console.log([x + x++ * ++x, x]);`,
    solution: `// ** first: 1 + 2 * 9 = 19; (3) * 9 = 27.
// !0 is true, + 1 = 2. typeof null + 1 = 'object1'. -3 % 2 = -1, + 1 = 0.
// (false && true) is false, || 'A' = 'A'. (0 || 'B') = 'B', null ?? 'B' = 'B'.
// Operands left to right: x is 1, x++ gives 1 (x=2), ++x gives 3 (x=3): 1 + 1 * 3 = 4.`,
    output: ['[19, 27]', "[2, 'object1', 0]", "['A', 'B']", '[4, 3]'],
    hints: [
      '`**` binds tighter than `*`, which binds tighter than `+`.',
      '`!` and `typeof` apply before `+`.',
      'Precedence groups the operators, but operands are still read left to right.',
    ],
    explanation:
      'Unary operators and `**` apply first, then `*` and `%`, then `+`. `&&` groups before `||`. In the last line, the operands are evaluated left to right (`1`, then `x++` gives `1`, then `++x` gives `3`), and only then are they combined: `1 + 1 * 3`.',
  },
  {
    id: 'fix-not-admin',
    kind: 'fix',
    title: 'Fix the admin check',
    level: 'easy',
    prompt:
      "`isNotAdmin(user)` should return `true` for every user whose `role` isn\u2019t `'admin'`. It always returns `false`. Fix the precedence bug.",
    starter: `function isNotAdmin(user) {
  return !user.role === 'admin';
}
`,
    solution: `function isNotAdmin(user) {
  return user.role !== 'admin'; // !x === y means (!x) === y
}
`,
    tests: `test('a guest is not an admin', () => {
  expect(isNotAdmin({ role: 'guest' })).toBe(true);
});
test('an admin is an admin', () => {
  expect(isNotAdmin({ role: 'admin' })).toBe(false);
});
test('no role is not an admin', () => {
  expect(isNotAdmin({})).toBe(true);
});`,
    hints: ["`!` binds tighter than `===`: the code compares a boolean with `'admin'`."],
    explanation:
      "`!user.role === 'admin'` is `(!user.role) === 'admin'`, a boolean compared with a string: always `false`. `!==` says what was meant. `!(user.role === 'admin')` works too.",
  },
] satisfies Exercise[];
