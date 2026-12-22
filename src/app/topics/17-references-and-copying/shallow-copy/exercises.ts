import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'spread-copy-puzzle',
    kind: 'predict',
    title: 'Mutate after a spread copy',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const original = { name: 'Zoro', swords: ['Wado'], stats: { hp: 100 } };
const copy = { ...original };

copy.name = 'Zoro (copy)';
copy.swords.push('Shusui');
copy.stats.hp = 50;
copy.stats = { hp: 999 };

const list = [original, { name: 'Sanji' }];
const listCopy = [...list];
listCopy[1].name = 'Mr. Prince';
listCopy[0] = { name: 'Brook' };

console.log(original.name, original.swords.length, original.stats.hp);
console.log(list[0].name, list[1].name);`,
    solution: `// name is a primitive at the top level: only the copy changes.
// swords and stats are shared: push and hp = 50 reach the original. Replacing copy.stats does not.
// The array copy shares its items: renaming list item 1 reaches list. Replacing slot 0 does not.`,
    output: ['Zoro 2 50', 'Zoro Mr. Prince'],
    hints: [
      'Mutating a nested object affects both; replacing it affects only the copy.',
      '`[...list]` copies the slots, not the objects in them.',
    ],
    explanation:
      'A shallow copy has its own top-level slots but shares every nested object. Mutations through shared objects reach the original; assigning a new value to a slot of the copy doesn\u2019t.',
  },
  {
    id: 'set-city',
    kind: 'write',
    title: 'Immutable nested update',
    level: 'medium',
    prompt:
      'Write `setCity(user, city)` that returns a new user with `address.city` changed, without mutating `user`. The result must be a new object, with a new `address`, but it should **share** unchanged nested data (like `user.tags`).',
    starter: `function setCity(user, city) {
  user.address.city = city;
  return user;
}
`,
    solution: `function setCity(user, city) {
  return { ...user, address: { ...user.address, city } }; // copy only the path you change
}
`,
    tests: `const nami = { name: 'Nami', address: { city: 'Cocoyasi', island: 'Conomi' }, tags: ['navigator'] };
test('returns the updated user', () => {
  expect(setCity(nami, 'Water 7')).toEqual({
    name: 'Nami',
    address: { city: 'Water 7', island: 'Conomi' },
    tags: ['navigator'],
  });
});
test('does not mutate the original', () => {
  setCity(nami, 'Alabasta');
  expect(nami.address.city).toBe('Cocoyasi');
});
test('new objects on the changed path, shared elsewhere', () => {
  const next = setCity(nami, 'Water 7');
  expect(next === nami).toBe(false);
  expect(next.address === nami.address).toBe(false);
  expect(next.tags === nami.tags).toBe(true);
});`,
    hints: [
      'Spread the user, then replace `address` with a spread of the old address plus the new city.',
      'Only copy the objects on the path to the change.',
    ],
    explanation:
      'Copying each level on the path to the change gives new references there (so change detection sees it) while leaving the original untouched. Everything off the path is shared, which is cheap and safe as long as nobody mutates it.',
  },
] satisfies Exercise[];
