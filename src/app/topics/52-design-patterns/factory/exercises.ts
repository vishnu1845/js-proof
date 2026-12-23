import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'test-factory',
    kind: 'write',
    title: 'A factory for test data',
    level: 'medium',
    interview: true,
    prompt:
      'Write `defineFactory(defaults)`. It returns `create(changes)`. Each object gets a new `id` (1, 2, 3, …), the default values, and then the changes. Default values that are functions are called with the `id`. Every object has its own copies of nested arrays and objects.',
    starter: `function defineFactory(defaults) {
  return (changes) => ({ id: 1, ...defaults, ...changes });
}
`,
    solution: `function defineFactory(defaults) {
  let nextId = 1;

  return (changes = {}) => {
    const id = nextId++;
    const object = { id };
    for (const [key, value] of Object.entries(defaults)) {
      object[key] = typeof value === 'function' ? value(id) : structuredClone(value);
    }
    return { ...object, ...changes };
  };
}
`,
    tests: `const createUser = defineFactory({ name: (id) => \`User \${id}\`, role: 'guest', tags: [] });
test('defaults, own ids and functions', () => {
  expect(createUser()).toEqual({ id: 1, name: 'User 1', role: 'guest', tags: [] });
  expect(createUser().name).toBe('User 2');
});
test('changes win', () => {
  const admin = createUser({ role: 'admin', id: 99 });
  expect([admin.id, admin.role]).toEqual([99, 'admin']);
});
test('nothing is shared', () => {
  const a = createUser();
  a.tags.push('x');
  expect(createUser().tags).toEqual([]);
});
test('each factory counts on its own', () => {
  expect(defineFactory({ x: 1 })()).toEqual({ id: 1, x: 1 });
});`,
    hints: [
      'The counter lives in the closure of `defineFactory`.',
      'A nested array in `defaults` would be shared by all objects. Copy it.',
    ],
    explanation:
      "Libraries for test data work exactly like this. In your tests you only write what matters: `createUser({ role: 'admin' })`.",
  },
] satisfies Exercise[];
