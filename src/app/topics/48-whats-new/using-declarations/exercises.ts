import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'with-resources',
    kind: 'write',
    title: 'using without using',
    level: 'hard',
    prompt:
      'Write `withResources(fn)`. It calls `fn(use)`. With `use(resource)`, `fn` registers something that has a `dispose()` method, and gets it back. When `fn` ends (also with an error), all resources are disposed in **reverse** order. `use(null)` is allowed. Return the result of `fn`.',
    starter: `function withResources(fn) {
  const resources = [];
  const result = fn((resource) => {
    resources.push(resource);
    return resource;
  });
  resources.forEach((resource) => resource.dispose());
  return result;
}
`,
    solution: `function withResources(fn) {
  const resources = [];
  const use = (resource) => {
    if (resource != null) resources.push(resource);
    return resource;
  };

  try {
    return fn(use);
  } finally {
    while (resources.length > 0) resources.pop().dispose();
  }
}
`,
    tests: `const make = (log, name) => ({ name, dispose: () => log.push(\`close \${name}\`) });
test('reverse order, and the result', () => {
  const log = [];
  const result = withResources((use) => {
    use(make(log, 'a'));
    const b = use(make(log, 'b'));
    log.push(\`work with \${b.name}\`);
    return 42;
  });
  expect(result).toBe(42);
  expect(log).toEqual(['work with b', 'close b', 'close a']);
});
test('also after an error', () => {
  const log = [];
  expect(() => withResources((use) => { use(make(log, 'a')); throw new Error('boom'); })).toThrow('boom');
  expect(log).toEqual(['close a']);
});
test('null is allowed', () => {
  expect(withResources((use) => use(null))).toBe(null);
});`,
    hints: [
      'Which keyword runs code in every case, after `return` and after `throw`?',
      'The last one in must be the first one out.',
    ],
    explanation:
      "That's what the engine does for you with `using`: a list, a `finally`, and backwards through the list.",
  },
] satisfies Exercise[];
