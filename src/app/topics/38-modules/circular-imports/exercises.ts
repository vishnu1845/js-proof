import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'find-cycle',
    kind: 'write',
    title: 'Find the circle',
    level: 'hard',
    prompt:
      "Write `findCycle(imports)`. `imports` maps each file to the files it imports. Return the first circle as a list that starts and ends with the same file, like `['a', 'b', 'a']`, or `null` if there is none. Start with the files in the given order.",
    starter: `function findCycle(imports) {
  for (const file in imports) {
    if (imports[file].includes(file)) return [file, file];
  }
  return null;
}
`,
    solution: `function findCycle(imports) {
  const done = new Set(); // files that are surely fine

  function visit(file, path) {
    if (path.includes(file)) return [...path.slice(path.indexOf(file)), file];
    if (done.has(file)) return null;

    for (const next of imports[file] ?? []) {
      const cycle = visit(next, [...path, file]);
      if (cycle) return cycle;
    }
    done.add(file);
    return null;
  }

  for (const file of Object.keys(imports)) {
    const cycle = visit(file, []);
    if (cycle) return cycle;
  }
  return null;
}
`,
    tests: `test('two files', () => {
  expect(findCycle({ a: ['b'], b: ['a'] })).toEqual(['a', 'b', 'a']);
});
test('a longer circle, not at the start', () => {
  expect(findCycle({ main: ['x'], x: ['y'], y: ['z'], z: ['x'] })).toEqual(['x', 'y', 'z', 'x']);
});
test('a file that imports itself', () => {
  expect(findCycle({ a: ['a'] })).toEqual(['a', 'a']);
});
test('sharing a file is not a circle', () => {
  expect(findCycle({ a: ['b', 'c'], b: ['d'], c: ['d'], d: [] })).toBe(null);
  expect(findCycle({})).toBe(null);
});`,
    hints: [
      'Go from file to file and remember the **path** you came from.',
      'If the next file is already in your path, you found a circle.',
      'Two files may import the same third file. So check the path, not all files you have ever seen.',
    ],
    explanation:
      "This is a depth-first search with a path. `done` only makes it faster: a file that was checked once without a circle doesn't need to be checked again.",
  },
] satisfies Exercise[];
