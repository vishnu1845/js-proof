import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'flags-puzzle',
    kind: 'predict',
    title: 'Writing to locked properties',
    level: 'medium',
    interview: true,
    prompt:
      'What does this code log? (It runs as a module, so it\u2019s strict mode. A caught error logs its name.)',
    starter: `const team7 = { leader: 'Kakashi' };
Object.defineProperty(team7, 'village', { value: 'Leaf', writable: false, configurable: true });

const attempt = (label, action) => {
  try {
    action();
    console.log(label, 'ok');
  } catch (error) {
    console.log(label, error.name);
  }
};

attempt('assign', () => { team7.village = 'Sand'; });
attempt('redefine', () => Object.defineProperty(team7, 'village', { value: 'Mist' }));
attempt('delete', () => { delete team7.village; });
attempt('PI', () => { Math.PI = 3; });

console.log(team7.village, Object.keys(team7));`,
    solution: `// village is read-only: assignment throws in strict mode.
// It's still configurable, so defineProperty can change it, and delete works.
// Math.PI is non-writable: TypeError. After the delete, only leader is left.`,
    output: [
      'assign TypeError',
      'redefine ok',
      'delete ok',
      'PI TypeError',
      "undefined ['leader']",
    ],
    hints: [
      '`writable: false` only blocks `=`; `configurable: true` still allows redefining and deleting.',
      'In strict code, a failed write throws instead of being ignored.',
    ],
    explanation:
      'Each flag controls a different operation. Assignment checks `writable`; `defineProperty` and `delete` check `configurable`. Because this code is strict, blocked writes throw a `TypeError` instead of failing silently.',
  },
  {
    id: 'is-read-only',
    kind: 'write',
    title: 'isReadOnly(obj, key)',
    level: 'medium',
    prompt:
      'Write `isReadOnly(obj, key)` that returns `true` if assigning to the **own** property `key` can\u2019t change it: a data property with `writable: false`, or an accessor with a getter but no setter. Return `false` for writable properties, accessors with a setter, and missing properties.',
    starter: `function isReadOnly(obj, key) {
  return obj[key] !== undefined;
}
`,
    solution: `function isReadOnly(obj, key) {
  const descriptor = Object.getOwnPropertyDescriptor(obj, key);
  if (!descriptor) return false; // no own property
  if ('value' in descriptor) return !descriptor.writable; // data property
  return descriptor.set === undefined; // accessor without a setter
}
`,
    tests: `test('normal properties are writable', () => {
  expect(isReadOnly({ name: 'Sakura' }, 'name')).toBe(false);
});
test('non-writable data properties', () => {
  const obj = Object.defineProperty({}, 'id', { value: 7 });
  expect(isReadOnly(obj, 'id')).toBe(true);
  expect(isReadOnly(Math, 'PI')).toBe(true);
});
test('accessors', () => {
  const obj = {
    get rank() {
      return 'jonin';
    },
    get level() {
      return 1;
    },
    set level(v) {},
  };
  expect(isReadOnly(obj, 'rank')).toBe(true);
  expect(isReadOnly(obj, 'level')).toBe(false);
});
test('missing properties', () => {
  expect(isReadOnly({}, 'nothing')).toBe(false);
});`,
    hints: [
      '`Object.getOwnPropertyDescriptor` returns `undefined` for missing properties.',
      'A data descriptor has a `value` key; an accessor descriptor has `get`/`set` instead.',
    ],
    explanation:
      'The descriptor tells you what kind of property it is. For data properties the `writable` flag decides; for accessors, a missing setter means assignments have no effect (or throw in strict code).',
  },
] satisfies Exercise[];
