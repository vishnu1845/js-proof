import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'reachable',
    kind: 'write',
    title: 'What can go?',
    level: 'medium',
    interview: true,
    prompt:
      "Write `garbage(heap, roots)`. `heap` is an object like `{ a: ['b'], b: [], c: ['a'] }`: each key is an object, the list says to which others it points. `roots` is a list of names. Return the names that can’t be reached, sorted.",
    starter: `function garbage(heap, roots) {
  return Object.keys(heap).filter((name) => !roots.includes(name)).sort();
}
`,
    solution: `function garbage(heap, roots) {
  const alive = new Set();
  const visit = (name) => {
    if (alive.has(name)) return;
    alive.add(name);
    heap[name].forEach(visit);
  };

  roots.forEach(visit);
  return Object.keys(heap)
    .filter((name) => !alive.has(name))
    .sort();
}
`,
    tests: `test('follows the chain', () => {
  expect(garbage({ a: ['b'], b: ['c'], c: [], d: [] }, ['a'])).toEqual(['d']);
});
test('pointing at something alive does not help', () => {
  expect(garbage({ a: [], x: ['a'] }, ['a'])).toEqual(['x']);
});
test('circles', () => {
  expect(garbage({ a: ['b'], b: ['a'], x: ['y'], y: ['x'] }, ['b'])).toEqual(['x', 'y']);
});
test('no roots', () => {
  expect(garbage({ b: [], a: [] }, [])).toEqual(['a', 'b']);
});`,
    hints: [
      "Start at the roots and follow every arrow. Remember where you've been in a `Set`.",
      'Without that check a circle never ends.',
    ],
    explanation:
      'You\'ve just written the first half of a real garbage collector: the "mark" step. The next lesson shows the second half.',
  },
] satisfies Exercise[];
