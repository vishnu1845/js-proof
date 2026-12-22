import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'template-puzzle',
    kind: 'predict',
    title: 'What goes into ${}?',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const crew = ['Luffy', 'Zoro'];
const ship = { name: 'Going Merry' };
let bounty;

console.log(\`Crew: \${crew}\`);
console.log(\`Ship: \${ship} / \${ship.name}\`);
console.log(\`Bounty: \${bounty} / \${bounty ?? 'unknown'}\`);
console.log(\`\${1 + 1}\${'1' + 1}\`);
console.log(\`Price: \\\${100}\`);`,
    solution: `// Arrays join with commas; objects become [object Object].
// undefined is written as the text 'undefined' unless you give a fallback.
// 1 + 1 is 2, '1' + 1 is '11': together '211'.
// An escaped \\\${ is printed literally.`,
    output: [
      'Crew: Luffy,Zoro',
      'Ship: [object Object] / Going Merry',
      'Bounty: undefined / unknown',
      '211',
      'Price: ${100}',
    ],
    hints: [
      'Each placeholder\u2019s value goes through `String(value)`.',
      'A backslash before `${` turns off interpolation.',
    ],
    explanation:
      'Interpolation converts each result to a string, so arrays join, objects print as `[object Object]` and `undefined` prints literally. An escaped `\\${` stays as text.',
  },
  {
    id: 'format-mission',
    kind: 'write',
    title: 'A mission report with a template',
    level: 'easy',
    prompt:
      "Write `report(mission)` that turns `{ name: 'Escort Tazuna', rank: 'C', team: ['Naruto', 'Sasuke', 'Sakura'] }` into `'C-rank: Escort Tazuna (Naruto, Sasuke, Sakura)'`. If `team` is empty, write `(no team)` instead.",
    starter: `function report(mission) {
  return mission.rank + '-rank: ' + mission.name + ' (' + mission.team + ')';
}
`,
    solution: `function report(mission) {
  const team = mission.team.length ? mission.team.join(', ') : 'no team';
  return \`\${mission.rank}-rank: \${mission.name} (\${team})\`;
}
`,
    tests: `test('a full team', () => {
  expect(report({ name: 'Escort Tazuna', rank: 'C', team: ['Naruto', 'Sasuke', 'Sakura'] })).toBe(
    'C-rank: Escort Tazuna (Naruto, Sasuke, Sakura)',
  );
});
test('one member', () => {
  expect(report({ name: 'Find the cat', rank: 'D', team: ['Lee'] })).toBe('D-rank: Find the cat (Lee)');
});
test('no team', () => {
  expect(report({ name: 'Scout', rank: 'B', team: [] })).toBe('B-rank: Scout (no team)');
});`,
    hints: [
      "An array in a template joins with `,` and no space; use `join(', ')`.",
      'Work out the team text first, then put everything in one template literal.',
    ],
    explanation:
      'Interpolating an array uses its default `toString`, which joins with bare commas. Preparing the pieces first keeps the template readable.',
  },
] satisfies Exercise[];
