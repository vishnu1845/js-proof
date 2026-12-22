import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'object-destructuring-puzzle',
    kind: 'predict',
    title: 'Rename, default, null',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log? (A caught error logs its name.)',
    starter: `const fighter = { name: 'Piccolo', race: 'Namekian', level: 0, mentor: null };

const { name: who, race = 'Saiyan', level = 100, mentor = 'Kami', home = 'Namek' } = fighter;
console.log(who, race, level, mentor, home);

const { length, toUpperCase } = 'Gohan';
console.log(length, typeof toUpperCase);

try {
  const { name } = fighter.student;
  console.log(name);
} catch (error) {
  console.log(error.name);
}`,
    solution: `// race and level exist (0 is a value), mentor is null: no defaults. home is missing: default.
// Strings are boxed, so length and inherited methods can be destructured.
// fighter.student is undefined: destructuring it throws.`,
    output: ['Piccolo Namekian 0 null Namek', '5 function', 'TypeError'],
    hints: [
      'Defaults only replace `undefined`; `0` and `null` are values.',
      'Destructuring reads properties, including inherited ones, from boxed primitives too.',
    ],
    explanation:
      'Only a missing or `undefined` property uses its default. A string is boxed, so `length` and prototype methods are readable. There\u2019s no object behind `undefined`, so destructuring it throws a `TypeError`.',
  },
  {
    id: 'format-member',
    kind: 'write',
    title: 'Rename and default',
    level: 'easy',
    prompt:
      "Write `formatMember(member)` that returns `'<displayName> · <role> · <level>'`. The name is in `member.username`, `role` defaults to `'guest'` and `level` defaults to `1`. Use object destructuring with a rename and defaults.",
    starter: `function formatMember(member) {
  const name = member.name;
  const role = member.role || 'guest';
  const level = member.level || 1;
  return \`\${name} · \${role} · \${level}\`;
}
`,
    solution: `function formatMember(member) {
  const { username: displayName, role = 'guest', level = 1 } = member;
  return \`\${displayName} · \${role} · \${level}\`;
}
`,
    tests: `test('uses the given values', () => {
  expect(formatMember({ username: 'Bulma', role: 'engineer', level: 7 })).toBe('Bulma · engineer · 7');
});
test('defaults for missing fields', () => {
  expect(formatMember({ username: 'Oolong' })).toBe('Oolong · guest · 1');
});
test('level 0 is kept', () => {
  expect(formatMember({ username: 'Puar', level: 0 })).toBe('Puar · guest · 0');
});`,
    hints: [
      'Rename with a colon: `{ username: displayName }`.',
      '`|| 1` replaces `0`; a destructuring default only replaces `undefined`.',
    ],
    explanation:
      'The starter read the wrong property and used `||`, which turns a real level of `0` into `1`. Destructuring renames `username` in place and applies defaults only to missing fields.',
  },
] satisfies Exercise[];
