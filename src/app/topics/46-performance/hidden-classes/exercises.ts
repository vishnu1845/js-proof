import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'same-shape',
    kind: 'write',
    title: 'Give all objects the same shape',
    level: 'medium',
    prompt:
      'Write `normalize(rows, defaults)`. The rows are objects with different properties in a different order. Return new objects that all have exactly the properties of `defaults`, in that order. Missing or `undefined` values are taken from `defaults`; other properties are dropped.',
    starter: `function normalize(rows, defaults) {
  return rows.map((row) => ({ ...row }));
}
`,
    solution: `function normalize(rows, defaults) {
  const entries = Object.entries(defaults);
  return rows.map((row) =>
    Object.fromEntries(entries.map(([key, fallback]) => [key, row[key] === undefined ? fallback : row[key]])),
  );
}
`,
    tests: `const defaults = { id: 0, name: '', price: null };
const result = normalize([{ name: 'Ramen', id: 1 }, { price: 5, id: 2, extra: true }, { id: 3, name: undefined }], defaults);
test('all values are right', () => {
  expect(result).toEqual([
    { id: 1, name: 'Ramen', price: null },
    { id: 2, name: '', price: 5 },
    { id: 3, name: '', price: null },
  ]);
});
test('same keys in the same order', () => {
  expect(result.map((row) => Object.keys(row).join())).toEqual(['id,name,price', 'id,name,price', 'id,name,price']);
});
test('null stays, the row is not changed', () => {
  const row = { id: null };
  expect(normalize([row], defaults)[0].id).toBe(null);
  expect(Object.keys(row)).toEqual(['id']);
});`,
    hints: [
      'Go through the keys of `defaults`, not of the row.',
      '`{ ...defaults, ...row }` is close, but keeps extra properties and lets `undefined` win.',
    ],
    explanation:
      'Clean data at the border of your app helps twice: the engine gets one shape, and your code never has to ask if a property exists.',
  },
] satisfies Exercise[];
