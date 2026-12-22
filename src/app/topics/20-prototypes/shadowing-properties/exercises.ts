import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'own-and-inherited',
    kind: 'write',
    title: 'Split own and inherited keys',
    level: 'medium',
    prompt:
      'Write `splitKeys(obj)` that returns `{ own, inherited }`: two arrays of the enumerable string keys `for...in` would visit, split into own and inherited, in `for...in` order.',
    starter: `function splitKeys(obj) {
  const own = [];
  const inherited = [];
  return { own, inherited };
}
`,
    solution: `function splitKeys(obj) {
  const own = [];
  const inherited = [];
  for (const key in obj) {
    // for...in visits own and inherited enumerable keys
    if (Object.hasOwn(obj, key)) own.push(key);
    else inherited.push(key);
  }
  return { own, inherited };
}
`,
    tests: `test('splits a simple chain', () => {
  const defaults = { theme: 'dark', lang: 'en' };
  const settings = Object.create(defaults);
  settings.volume = 5;
  expect(splitKeys(settings)).toEqual({ own: ['volume'], inherited: ['theme', 'lang'] });
});
test('a shadowed key counts once, as own', () => {
  const defaults = { theme: 'dark' };
  const settings = Object.create(defaults);
  settings.theme = 'light';
  expect(splitKeys(settings)).toEqual({ own: ['theme'], inherited: [] });
});
test('a plain object has only own keys', () => {
  expect(splitKeys({ a: 1, b: 2 })).toEqual({ own: ['a', 'b'], inherited: [] });
});
test('works with no prototype', () => {
  const bare = Object.create(null);
  bare.x = 1;
  expect(splitKeys(bare)).toEqual({ own: ['x'], inherited: [] });
});`,
    hints: [
      '`for...in` visits own and inherited enumerable keys.',
      'Use `Object.hasOwn(obj, key)` to decide which array each key goes into. (`obj.hasOwnProperty` doesn\u2019t exist on `Object.create(null)` objects.)',
    ],
    explanation:
      '`for...in` walks the whole chain but lists a shadowed key only once. `Object.hasOwn` sorts each key into own or inherited, and it works even on objects without a prototype.',
  },
  {
    id: 'setter-on-prototype',
    kind: 'predict',
    title: 'Assigning through a prototype setter',
    level: 'hard',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const proto = {
  log: [],
  set power(value) {
    this.log.push(value);
  },
  level: 1,
};

const goku = Object.create(proto);

goku.power = 9000;
goku.level = 2;

console.log(Object.keys(goku));
console.log(proto.log, proto.level, goku.level);`,
    solution: `// goku.power = ... finds a setter up the chain: the setter runs, no own property.
// Inside it, this.log is read through the chain: proto.log gets the value.
// goku.level = 2 is a plain inherited value: it creates an own level on goku.`,
    output: ["['level']", '[9000] 1 2'],
    hints: [
      'An inherited setter runs instead of creating an own property.',
      '`this.log` inside the setter: where is `log` found?',
    ],
    explanation:
      'Assigning to a name that has a setter on the prototype calls the setter, with `this = goku`. `this.log` is found on `proto`, so the shared array changes. A plain inherited value like `level` gets shadowed by a new own property instead.',
  },
] satisfies Exercise[];
