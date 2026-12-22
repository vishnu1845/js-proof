import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'missing-fields',
    kind: 'write',
    title: 'Find missing required fields',
    level: 'easy',
    prompt:
      'Write `missingFields(record, required)` that returns the names in `required` that `record` doesn\u2019t have as **own** properties. A field that exists with the value `undefined` or `null` counts as present. Inherited properties don\u2019t count.',
    starter: `function missingFields(record, required) {
  return required.filter((field) => !record[field]);
}
`,
    solution: `function missingFields(record, required) {
  return required.filter((field) => !Object.hasOwn(record, field));
}
`,
    tests: `test('finds missing fields', () => {
  expect(missingFields({ name: 'Ino' }, ['name', 'village', 'rank'])).toEqual(['village', 'rank']);
});
test('falsy and undefined values count as present', () => {
  expect(missingFields({ score: 0, note: '', team: undefined, x: null }, ['score', 'note', 'team', 'x'])).toEqual([]);
});
test('inherited properties do not count', () => {
  const record = Object.create({ village: 'Leaf' });
  expect(missingFields(record, ['village', 'toString'])).toEqual(['village', 'toString']);
});
test('works on objects without a prototype', () => {
  const record = Object.create(null);
  record.name = 'Choji';
  expect(missingFields(record, ['name', 'rank'])).toEqual(['rank']);
});`,
    hints: [
      "`!record[field]` treats `0` and `''` as missing, and sees inherited values.",
      '`Object.hasOwn(record, field)` checks own properties only, and works on every object.',
    ],
    explanation:
      'The question is "does the record have this key?", not "is the value truthy?". `Object.hasOwn` answers exactly that, ignores the prototype chain, and doesn\u2019t need the object to have any methods.',
  },
  {
    id: 'checks-puzzle',
    kind: 'predict',
    title: 'Four ways to check',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const base = { village: 'Leaf' };
const ninja = Object.create(base);
ninja.name = 'Kiba';
ninja.partner = undefined;

const check = (key) => [
  key in ninja,
  Object.hasOwn(ninja, key),
  ninja[key] !== undefined,
];

console.log(check('name'));
console.log(check('village'));
console.log(check('partner'));
console.log(check('rank'));`,
    solution: `// name: own, defined. village: inherited (in yes, hasOwn no). partner: own but undefined.
// rank: nowhere.`,
    output: [
      '[true, true, true]',
      '[true, false, true]',
      '[true, true, false]',
      '[false, false, false]',
    ],
    hints: [
      '`in` follows the prototype chain; `Object.hasOwn` doesn\u2019t.',
      'A property can exist and still hold `undefined`.',
    ],
    explanation:
      'Each check answers a different question: `in` asks "reachable?", `hasOwn` asks "mine?", and `!== undefined` asks "has a value?". They only all agree for ordinary own, defined properties.',
  },
] satisfies Exercise[];
