import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'update-nested',
    kind: 'write',
    title: 'Update nested state immutably',
    level: 'hard',
    interview: true,
    prompt:
      'Write `addPoints(state, team, points)` for a state like `{ round: 1, teams: { leaf: { score: 10, wins: 1 }, sand: { score: 5, wins: 0 } } }`. Return a **new** state with `points` added to that team\u2019s `score`, without changing the original. Teams you don\u2019t touch must keep their **same** object (shared, not copied).',
    starter: `function addPoints(state, team, points) {
  state.teams[team].score += points;
  return state;
}
`,
    solution: `function addPoints(state, team, points) {
  const current = state.teams[team];
  return {
    ...state,
    teams: {
      ...state.teams,
      [team]: { ...current, score: current.score + points }, // copy only the path to the change
    },
  };
}
`,
    tests: `const fresh = () => ({ round: 1, teams: { leaf: { score: 10, wins: 1 }, sand: { score: 5, wins: 0 } } });
test('adds the points', () => {
  const next = addPoints(fresh(), 'leaf', 7);
  expect(next.teams.leaf).toEqual({ score: 17, wins: 1 });
  expect(next.round).toBe(1);
});
test('does not change the original', () => {
  const state = fresh();
  addPoints(state, 'leaf', 7);
  expect(state).toEqual(fresh());
});
test('copies the changed path, shares the rest', () => {
  const state = fresh();
  const next = addPoints(state, 'leaf', 1);
  expect(next === state).toBe(false);
  expect(next.teams === state.teams).toBe(false);
  expect(next.teams.leaf === state.teams.leaf).toBe(false);
  expect(next.teams.sand).toBe(state.teams.sand);
});`,
    hints: [
      'Copy each level on the way down: the state, `teams`, and the one team.',
      'A computed key writes the right team: `{ ...state.teams, [team]: { ... } }`.',
    ],
    explanation:
      'Spread only copies one level, so each object on the path to the change gets its own spread. Everything else is shared by reference, which is cheap and lets `===` show exactly what changed.',
  },
  {
    id: 'shallow-copy-puzzle',
    kind: 'predict',
    title: 'Shallow copies and freezing',
    level: 'hard',
    prompt:
      'What does this code log? (It runs as a module, so it\u2019s strict mode. A caught error logs its name.)',
    starter: `const original = { name: 'Gaara', gourd: { sand: 100 } };

const copy = { ...original };
copy.name = 'Kankuro';
copy.gourd.sand = 50;

const deep = structuredClone(original);
deep.gourd.sand = 0;

console.log([original.name, original.gourd.sand, deep.gourd.sand]);

const frozen = Object.freeze({ village: 'Sand', leader: { name: 'Rasa' } });
frozen.leader.name = 'Gaara';
try {
  frozen.village = 'Leaf';
} catch (error) {
  console.log(error.name);
}
console.log([frozen.village, frozen.leader.name]);`,
    solution: `// The spread copied name, but gourd is the SAME object: its sand changed to 50.
// structuredClone made a separate gourd: changing it doesn't touch the original.
// freeze is shallow: the nested leader can still change. The top-level write throws in strict mode.`,
    output: ["['Gaara', 50, 0]", 'TypeError', "['Sand', 'Gaara']"],
    hints: [
      'Spread copies one level; nested objects are shared.',
      '`Object.freeze` protects only the object\u2019s own properties.',
    ],
    explanation:
      'A shallow copy shares nested objects, so changes through `copy.gourd` show in `original`. `structuredClone` copies deeply. `Object.freeze` blocks writes to its own properties (a `TypeError` in strict code) but leaves nested objects mutable.',
  },
] satisfies Exercise[];
