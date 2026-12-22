import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'fix-shared-defaults',
    kind: 'fix',
    title: 'Fix the shared defaults',
    level: 'medium',
    interview: true,
    prompt:
      '`createPlayer(name)` returns `{ name, items: [], stats: { hp: 100 } }`. But adding an item to one player adds it to every player, and changing one player’s `hp` changes all of them. Fix it so each player gets its own `items` and `stats`.',
    starter: `const DEFAULTS = { items: [], stats: { hp: 100 } };

function createPlayer(name) {
  return { name, ...DEFAULTS };
}
`,
    solution: `function makeDefaults() {
  return { items: [], stats: { hp: 100 } }; // new objects on every call
}

function createPlayer(name) {
  return { name, ...makeDefaults() };
}
`,
    tests: `test('each player has its own items', () => {
  const luffy = createPlayer('Luffy');
  const zoro = createPlayer('Zoro');
  luffy.items.push('straw hat');
  expect(zoro.items).toEqual([]);
});
test('each player has its own stats', () => {
  const nami = createPlayer('Nami');
  const usopp = createPlayer('Usopp');
  nami.stats.hp = 40;
  expect(usopp.stats.hp).toBe(100);
});
test('shape is right', () => {
  expect(createPlayer('Sanji')).toEqual({ name: 'Sanji', items: [], stats: { hp: 100 } });
});`,
    hints: [
      'Spread copies the top level only: `items` and `stats` are still the same objects.',
      'Build the defaults inside a function so every call creates new ones.',
    ],
    explanation:
      'Spreading `DEFAULTS` copied references to one shared `items` array and one `stats` object. A factory function creates fresh nested objects on every call, so players no longer share them.',
  },
  {
    id: 'fill-puzzle',
    kind: 'predict',
    title: 'How many objects?',
    level: 'medium',
    prompt: 'What does this code log?',
    starter: `const boards = Array(2).fill({ score: 0 });
boards[0].score = 5;

const rows = Array.from({ length: 2 }, () => ({ score: 0 }));
rows[0].score = 5;

const crew = ['Zoro', 'Luffy', 'Nami'];
const sorted = crew.sort();
const reversed = crew.toReversed();
reversed.push('Chopper');

console.log(boards[1].score, rows[1].score);
console.log(crew, sorted === crew, reversed.length, crew.length);`,
    solution: `// fill reuses one object: both slots show 5. Array.from builds a new object per slot.
// sort works in place and returns the same array. toReversed returns a new array.`,
    output: ['5 0', "['Luffy', 'Nami', 'Zoro'] true 4 3"],
    hints: [
      '`fill` puts the same value in every slot.',
      '`sort` changes the array it\u2019s called on and returns that same array.',
    ],
    explanation:
      '`fill` with an object creates one object and many references to it, while `Array.from` with a function creates one per slot. `sort` mutates and returns the original; `toReversed` leaves it alone and returns a copy.',
  },
] satisfies Exercise[];
