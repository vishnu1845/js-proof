import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'to-public-user',
    kind: 'write',
    title: 'Strip secrets with rest',
    level: 'easy',
    interview: true,
    prompt:
      'Write `toPublicUser(user)` that returns a new object with every property except `password` and `token`, and doesn\u2019t change `user`. Also write `splitHead(list)` returning `{ head, tail }`, where `head` is the first item and `tail` a new array of the rest. Use rest in destructuring for both.',
    starter: `function toPublicUser(user) {
  delete user.password;
  delete user.token;
  return user;
}

function splitHead(list) {
  return { head: list[0], tail: list };
}
`,
    solution: `function toPublicUser(user) {
  const { password, token, ...publicUser } = user;
  return publicUser;
}

function splitHead(list) {
  const [head, ...tail] = list;
  return { head, tail };
}
`,
    tests: `test('removes the secrets', () => {
  const user = { id: 7, name: 'Bulma', password: 'pw', token: 't', role: 'admin' };
  expect(toPublicUser(user)).toEqual({ id: 7, name: 'Bulma', role: 'admin' });
});
test('does not mutate the user', () => {
  const user = { name: 'Chi-Chi', password: 'pw' };
  toPublicUser(user);
  expect(user.password).toBe('pw');
});
test('splitHead', () => {
  expect(splitHead(['Goku', 'Gohan', 'Goten'])).toEqual({ head: 'Goku', tail: ['Gohan', 'Goten'] });
  expect(splitHead(['Pan'])).toEqual({ head: 'Pan', tail: [] });
  expect(splitHead([])).toEqual({ head: undefined, tail: [] });
});
test('tail is a new array', () => {
  const list = ['a', 'b'];
  expect(splitHead(list).tail === list).toBe(false);
});`,
    hints: [
      '`const { password, token, ...publicUser } = user` collects everything else.',
      '`const [head, ...tail] = list` does the same for arrays.',
    ],
    explanation:
      'Naming the unwanted keys pulls them out, and the rest object holds a fresh copy of everything else, so the original is untouched. Array rest always produces a new array, even when it\u2019s empty.',
  },
  {
    id: 'rest-puzzle',
    kind: 'predict',
    title: 'What rest collects',
    level: 'medium',
    prompt: 'What does this code log?',
    starter: `const proto = { inherited: true };
const fighter = Object.create(proto);
fighter.name = 'Krillin';
fighter.wins = 3;
fighter.gear = { ring: 'none' };

const { name, ...others } = fighter;
others.gear.ring = 'wedding';

const [first, ...letters] = 'Destructo';
const [, , ...empty] = [1];

console.log(Object.keys(others), others.inherited, fighter.gear.ring);
console.log(first, letters.length, empty);`,
    solution: `// Object rest copies own enumerable properties only: wins and gear, not inherited.
// It's shallow: others.gear is the same object as fighter.gear.
// Strings are iterable: D, then 8 letters. Nothing left for the last rest: [].`,
    output: ["['wins', 'gear'] undefined wedding", 'D 8 []'],
    hints: [
      'Object rest skips inherited properties.',
      'Rest copies one level: nested objects are shared.',
    ],
    explanation:
      'Object rest builds a plain object from the remaining own enumerable properties, so the inherited one is missing and nested objects are shared. Array rest takes the remaining items of any iterable, and gives `[]` when none are left.',
  },
] satisfies Exercise[];
