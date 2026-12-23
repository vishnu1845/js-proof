import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'build-order',
    kind: 'write',
    title: 'In which order do modules run?',
    level: 'medium',
    interview: true,
    prompt:
      "A module runs only after everything it imports. Write `runOrder(entry, imports)`, where `imports` is an object like `{ main: ['a', 'b'], a: ['c'] }` (missing = no imports). Return the names in the order in which they run. Each one runs only once. Circles must not lead to an endless loop.",
    starter: `function runOrder(entry, imports) {
  return [entry, ...(imports[entry] ?? [])];
}
`,
    solution: `function runOrder(entry, imports) {
  const seen = new Set();
  const order = [];

  const visit = (name) => {
    if (seen.has(name)) return;
    seen.add(name);
    (imports[name] ?? []).forEach(visit); // first everything it needs
    order.push(name); // then the module itself
  };

  visit(entry);
  return order;
}
`,
    tests: `test('imports first', () => {
  expect(runOrder('main', { main: ['a', 'b'], a: ['c'] })).toEqual(['c', 'a', 'b', 'main']);
});
test('each only once', () => {
  expect(runOrder('main', { main: ['a', 'b'], a: ['shared'], b: ['shared'] })).toEqual(['shared', 'a', 'b', 'main']);
});
test('circles', () => {
  expect(runOrder('a', { a: ['b'], b: ['a'] })).toEqual(['b', 'a']);
});`,
    hints: [
      'Mark a module as seen when you **enter** it. That stops circles.',
      'Put it into the list only **after** all its imports.',
    ],
    explanation:
      'This is called "topological sort" and also solves "which course must I take first?". Your browser does exactly this with `import`.',
  },
] satisfies Exercise[];
