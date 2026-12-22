import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'pick-and-omit',
    kind: 'write',
    title: 'pick(obj, keys) and omit(obj, keys)',
    level: 'medium',
    interview: true,
    prompt:
      'Write `pick(obj, keys)`, returning a new object with only the listed own keys (skipping ones `obj` doesn\u2019t have), and `omit(obj, keys)`, returning a new object with every own key except the listed ones. Neither may change `obj`.',
    starter: `function pick(obj, keys) {
  return obj;
}

function omit(obj, keys) {
  for (const key of keys) delete obj[key];
  return obj;
}
`,
    solution: `function pick(obj, keys) {
  const result = {};
  for (const key of keys) {
    if (Object.hasOwn(obj, key)) result[key] = obj[key];
  }
  return result;
}

function omit(obj, keys) {
  const result = { ...obj }; // a copy: the original keeps its keys
  for (const key of keys) delete result[key];
  return result;
}
`,
    tests: `const ninja = { name: 'Neji', clan: 'Hyuga', rank: 'Jonin', seal: 'caged bird' };
test('pick keeps only the listed keys', () => {
  expect(pick(ninja, ['name', 'rank'])).toEqual({ name: 'Neji', rank: 'Jonin' });
  expect(pick(ninja, ['name', 'missing'])).toEqual({ name: 'Neji' });
});
test('omit drops the listed keys', () => {
  expect(omit(ninja, ['seal', 'clan'])).toEqual({ name: 'Neji', rank: 'Jonin' });
});
test('the original is untouched', () => {
  pick(ninja, ['name']);
  omit(ninja, ['seal']);
  expect(Object.keys(ninja)).toEqual(['name', 'clan', 'rank', 'seal']);
});
test('both return new objects', () => {
  expect(pick(ninja, []) === ninja).toBe(false);
  expect(omit(ninja, []) === ninja).toBe(false);
});`,
    hints: [
      '`pick`: start with `{}` and copy each listed key that `Object.hasOwn` finds.',
      '`omit`: copy with `{ ...obj }` first, then `delete` from the copy.',
    ],
    explanation:
      '`delete` on the original would change the caller\u2019s object. Building a new object (or deleting from a copy) keeps both helpers pure. `Object.hasOwn` stops `pick` from adding `undefined` keys for missing names.',
  },
  {
    id: 'delete-puzzle',
    kind: 'predict',
    title: 'What delete really does',
    level: 'hard',
    prompt:
      'What does this code log? (It runs as a module, so it\u2019s strict mode. A caught error logs its name.)',
    starter: `const scroll = { title: 'Rasengan', level: 'A' };
console.log(delete scroll.level, delete scroll.nothing, Object.keys(scroll));

const proto = { inherited: true };
const child = Object.create(proto);
console.log(delete child.inherited, child.inherited);

const list = ['a', 'b', 'c'];
delete list[0];
console.log(list.length, 0 in list, list[0]);

const frozen = Object.freeze({ seal: 'yes' });
try {
  delete frozen.seal;
} catch (error) {
  console.log(error.name);
}`,
    solution: `// Deleting an existing or a missing own property both return true.
// child has no own 'inherited', so delete returns true but the inherited value stays.
// delete on an array leaves a hole: length 3, index 0 no longer exists.
// A frozen object's properties can't be deleted: TypeError in strict mode.`,
    output: ["true true ['title']", 'true true', '3 false undefined', 'TypeError'],
    hints: [
      '`delete` returns `true` whenever nothing prevented it, even if there was nothing to delete.',
      'It only ever touches the object\u2019s own properties.',
    ],
    explanation:
      '`delete` reports success unless a property is protected. It can\u2019t reach inherited properties, leaves holes in arrays, and throws in strict code when the property is non-configurable, as in a frozen object.',
  },
] satisfies Exercise[];
