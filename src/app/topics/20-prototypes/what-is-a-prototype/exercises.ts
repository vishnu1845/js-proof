import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'linked-not-copied',
    kind: 'predict',
    title: 'Linked, not copied',
    level: 'easy',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const hero = { power: 'punch' };
const goku = Object.create(hero);
const vegeta = Object.create(hero);

console.log(goku.power, vegeta.power);

hero.power = 'Kamehameha';
console.log(goku.power, vegeta.power);

console.log(Object.keys(goku).length);`,
    solution: `// Neither object has its own power: both read it from hero.
// Changing hero changes what both see. goku has no own keys.`,
    output: ['punch punch', 'Kamehameha Kamehameha', '0'],
    hints: ['Does `goku` have its own `power`, or does it read it from `hero`?'],
    explanation:
      '`goku` and `vegeta` are empty objects linked to `hero`. Every read of `power` goes to `hero`, so a change there shows up in both. `Object.keys` lists only own properties: none.',
  },
  {
    id: 'shared-methods',
    kind: 'write',
    title: 'Share methods through a prototype',
    level: 'medium',
    prompt:
      'Write `makeNinja(name)` that returns a new object with its own `name`, whose prototype is `ninjaMethods`. Every ninja must share the same `intro` method (don\u2019t copy it).',
    starter: `const ninjaMethods = {
  intro() {
    return \`I am \${this.name}\`;
  },
};

function makeNinja(name) {
  return { name };
}
`,
    solution: `const ninjaMethods = {
  intro() {
    return \`I am \${this.name}\`;
  },
};

function makeNinja(name) {
  const ninja = Object.create(ninjaMethods); // link, don't copy
  ninja.name = name;
  return ninja;
}
`,
    tests: `test('intro works', () => {
  expect(makeNinja('Naruto').intro()).toBe('I am Naruto');
});
test('the prototype is ninjaMethods', () => {
  expect(Object.getPrototypeOf(makeNinja('Hinata'))).toBe(ninjaMethods);
});
test('intro is shared, not copied', () => {
  const a = makeNinja('Shikamaru');
  const b = makeNinja('Choji');
  expect(a.intro).toBe(b.intro);
  expect(Object.keys(a)).toEqual(['name']);
});
test('a new method on ninjaMethods reaches existing ninjas', () => {
  const lee = makeNinja('Rock Lee');
  ninjaMethods.train = function () {
    return \`\${this.name} trains\`;
  };
  expect(lee.train()).toBe('Rock Lee trains');
});`,
    hints: [
      '`Object.create(ninjaMethods)` makes an empty object whose prototype is `ninjaMethods`.',
      'Then add `name` as its own property and return it.',
    ],
    explanation:
      'Each ninja is a small object holding only its `name`, linked to `ninjaMethods`. `intro` exists once and is found through the link, and `this` is whichever ninja called it.',
  },
] satisfies Exercise[];
