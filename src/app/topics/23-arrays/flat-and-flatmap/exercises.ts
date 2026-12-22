import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'flatten',
    kind: 'write',
    title: 'Write your own flatten(arr, depth)',
    level: 'medium',
    interview: true,
    prompt:
      'Without using `flat` or `flatMap`, write `flatten(arr, depth = 1)` that behaves like `arr.flat(depth)` for arrays without holes: it merges nested arrays up to `depth` levels (`Infinity` means all), and returns a new array.',
    starter: `function flatten(arr, depth = 1) {
  return arr.flat(depth);
}
`,
    solution: `function flatten(arr, depth = 1) {
  const result = [];
  for (const item of arr) {
    if (Array.isArray(item) && depth > 0) {
      result.push(...flatten(item, depth - 1)); // one level used up
    } else {
      result.push(item);
    }
  }
  return result;
}
`,
    tests: `const nested = [1, [2, [3, [4]]], 5];
test('flattens by depth', () => {
  expect(flatten(nested)).toEqual([1, 2, [3, [4]], 5]);
  expect(flatten(nested, 2)).toEqual([1, 2, 3, [4], 5]);
  expect(flatten(nested, Infinity)).toEqual([1, 2, 3, 4, 5]);
  expect(flatten(nested, 0)).toEqual(nested);
});
test('returns a new array and leaves strings alone', () => {
  const input = [['Goku'], 'Vegeta'];
  const result = flatten(input);
  expect(result).toEqual(['Goku', 'Vegeta']);
  expect(result === input).toBe(false);
});
test('does not use flat', () => {
  expect(/\\.flat(Map)?\\(/.test(String(flatten))).toBe(false);
});`,
    hints: [
      'Loop over the items; plain values go straight into the result.',
      'For an array item, recurse with `depth - 1` and push its items, as long as `depth > 0`.',
      '`Infinity - 1` is still `Infinity`.',
    ],
    explanation:
      'Each level of recursion unwraps one level of nesting and spends one unit of `depth`. With `Infinity`, the depth never runs out, so everything is flattened. `Array.isArray` keeps strings and other values from being split.',
  },
  {
    id: 'flatmap-puzzle',
    kind: 'predict',
    title: 'What flatMap keeps',
    level: 'medium',
    prompt: 'What does this code log?',
    starter: `const team = ['Goku', 'Krillin', 'Yamcha'];

console.log(team.flatMap((name) => (name.length > 5 ? [] : [name, name.length])));
console.log(team.flatMap((name) => [[name]]));
console.log([1, , [2, , 3]].flat(), ['Kai', ['Ken']].flat());
console.log([[1], [2]].flatMap((x) => x), [1, 2].flatMap((x) => x * 10));`,
    solution: `// Returning [] drops an item; returning two values adds both. Krillin and Yamcha are too long.
// flatMap only removes one level, so [[name]] leaves [name].
// flat removes holes, even inside the nested array it flattens. Strings aren't split.
// Non-array results are kept as they are.`,
    output: [
      "['Goku', 4]",
      "[['Goku'], ['Krillin'], ['Yamcha']]",
      "[1, 2, 3] ['Kai', 'Ken']",
      '[1, 2] [10, 20]',
    ],
    hints: [
      '`flatMap` flattens exactly one level of what your function returns.',
      '`flat` skips holes in every array it flattens.',
    ],
    explanation:
      '`flatMap` is a map followed by a one-level flatten, so empty arrays vanish, multi-item arrays expand, deeper nesting survives, and plain values stay single. `flat` skips holes and only merges arrays, never strings.',
  },
] satisfies Exercise[];
