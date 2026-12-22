import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'chain-values',
    kind: 'predict',
    title: 'Values through a chain',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const base = Promise.resolve(2);

base
  .then((n) => n * 10)
  .then((n) => Promise.resolve(n + 1))
  .then((n) => {
    console.log('chain:', n);
  })
  .then((n) => console.log('after a step with no return:', n));

base.then((n) => console.log('branch:', n));`,
    solution: `// 2 → 20 → a promise of 21 (flattened) → logs 21, returns nothing → undefined.
// The second then on base is a separate branch: it gets base's own value, 2.`,
    output: ['branch: 2', 'chain: 21', 'after a step with no return: undefined'],
    hints: [
      'A returned promise is unwrapped: the next step gets its value.',
      'A step that returns nothing passes `undefined` on.',
      'Each step is a microtask. The branch needs one step; the chain needs several.',
    ],
    explanation:
      'Each `then` gets what the previous callback returned, with promises flattened. The branch hangs directly off `base`, so it gets `2` and, being only one step deep, logs first.',
  },
  {
    id: 'fix-missing-return',
    kind: 'fix',
    title: 'Fix the chain that doesn\u2019t wait',
    level: 'easy',
    prompt:
      '`loadTeam(name)` should fulfil with the ninja\u2019s team name, but it fulfils with `undefined`. Fix the chain.',
    starter: `const fetchNinja = (name) => Promise.resolve({ name, teamId: 7 });
const fetchTeam = (id) =>
  new Promise((resolve) => setTimeout(() => resolve({ id, name: \`Team \${id}\` }), 10));

function loadTeam(name) {
  return fetchNinja(name)
    .then((ninja) => {
      fetchTeam(ninja.teamId);
    })
    .then((team) => team?.name);
}
`,
    solution: `const fetchNinja = (name) => Promise.resolve({ name, teamId: 7 });
const fetchTeam = (id) =>
  new Promise((resolve) => setTimeout(() => resolve({ id, name: \`Team \${id}\` }), 10));

function loadTeam(name) {
  return fetchNinja(name)
    .then((ninja) => fetchTeam(ninja.teamId)) // return the promise so the chain waits
    .then((team) => team.name);
}
`,
    tests: `test('fulfils with the team name', async () => {
  expect(await loadTeam('Sakura')).toBe('Team 7');
});
test('waits for the team to load', async () => {
  const start = Date.now();
  await loadTeam('Sasuke');
  expect(Date.now() - start).toBeGreaterThan(4);
});`,
    hints: ['The first `then` callback starts `fetchTeam` but doesn\u2019t `return` it.'],
    explanation:
      'Without `return`, the first step fulfils with `undefined` immediately and the team arrives too late for anyone to see. Returning the promise makes the chain wait and pass the team on.',
  },
] satisfies Exercise[];
