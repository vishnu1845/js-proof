import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'deep-freeze',
    kind: 'write',
    title: 'deepFreeze(obj)',
    level: 'medium',
    interview: true,
    prompt:
      'Write `deepFreeze(value)` that freezes an object or array and every object or array nested inside it, then returns `value`. Primitives are returned unchanged. It must not crash on circular references.',
    starter: `function deepFreeze(value) {
  return Object.freeze(value);
}
`,
    solution: `function deepFreeze(value) {
  if (value === null || typeof value !== 'object') return value; // primitives
  if (Object.isFrozen(value)) return value; // already frozen: also stops cycles

  Object.freeze(value);
  for (const key of Reflect.ownKeys(value)) deepFreeze(value[key]);
  return value;
}
`,
    tests: `test('freezes every level', () => {
  const data = deepFreeze({ team: { members: ['Neji', { name: 'Lee' }] }, id: 1 });
  expect(Object.isFrozen(data)).toBe(true);
  expect(Object.isFrozen(data.team)).toBe(true);
  expect(Object.isFrozen(data.team.members)).toBe(true);
  expect(Object.isFrozen(data.team.members[1])).toBe(true);
});
test('nested writes throw in strict mode', () => {
  const data = deepFreeze({ list: [1] });
  expect(() => data.list.push(2)).toThrow(TypeError);
});
test('returns the same object and leaves primitives alone', () => {
  const obj = {};
  expect(deepFreeze(obj) === obj).toBe(true);
  expect(deepFreeze(42)).toBe(42);
  expect(deepFreeze(null)).toBeNull();
});
test('survives circular references', () => {
  const a = { name: 'loop' };
  a.self = a;
  expect(() => deepFreeze(a)).not.toThrow();
  expect(Object.isFrozen(a)).toBe(true);
});`,
    hints: [
      'Freeze the value, then call `deepFreeze` on each property value.',
      'Return early for primitives and for objects that are already frozen.',
      'Freezing before recursing means a cycle finds the object already frozen.',
    ],
    explanation:
      'Recursion reaches every nested object, and the `isFrozen` check doubles as cycle protection because each object is frozen before its children are visited. `Reflect.ownKeys` also catches symbol and non-enumerable keys.',
  },
  {
    id: 'freeze-limits-puzzle',
    kind: 'predict',
    title: 'What freeze doesn\u2019t stop',
    level: 'hard',
    prompt: 'What does this code log? (It runs as a module, so it\u2019s strict mode.)',
    starter: `const roster = Object.freeze({
  members: new Map([['Neji', 'Byakugan']]),
  meta: { updated: 0 },
});

roster.members.set('Lee', 'Taijutsu');
roster.meta.updated = 1;

let hidden = 'secret';
const vault = Object.freeze({
  get code() {
    return hidden;
  },
  set code(value) {
    hidden = value;
  },
});
vault.code = 'changed';

console.log(roster.members.size, roster.meta.updated, vault.code);`,
    solution: `// A Map keeps its entries in internal data, not properties: set still works.
// meta is a nested object: freezing roster didn't freeze it.
// The accessor property is frozen, but its setter still runs and changes a variable outside.`,
    output: ['2 1 changed'],
    hints: [
      'A Map\u2019s entries aren\u2019t properties of the Map object.',
      'Freezing locks the accessor property itself, not what its setter does.',
    ],
    explanation:
      '`Object.freeze` only locks properties of that one object. Map entries are internal data, nested objects are separate objects, and a frozen accessor\u2019s setter is still an ordinary function that can change state stored elsewhere.',
  },
] satisfies Exercise[];
