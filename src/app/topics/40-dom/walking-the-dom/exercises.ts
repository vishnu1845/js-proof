import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'count-by-tag',
    kind: 'write',
    title: 'Count all tags',
    level: 'medium',
    interview: true,
    env: 'dom',
    prompt:
      'Write `countTags(root)`. Go through **all** elements inside `root` (not `root` itself), at every depth, and return an object like `{ div: 2, p: 1 }` with the tag names in small letters. Write it with recursion, without `querySelectorAll`.',
    starter: `function countTags(root) {
  const counts = {};
  for (const child of root.children) {
    counts[child.tagName] = 1;
  }
  return counts;
}
`,
    solution: `function countTags(root, counts = {}) {
  for (const child of root.children) {
    const tag = child.tagName.toLowerCase();
    counts[tag] = (counts[tag] ?? 0) + 1;
    countTags(child, counts);
  }
  return counts;
}
`,
    tests: `const make = (html) => Object.assign(document.createElement('section'), { innerHTML: html });
test('counts one level', () => {
  expect(countTags(make('<p>a</p><p>b</p><b>c</b>'))).toEqual({ p: 2, b: 1 });
});
test('counts every depth', () => {
  expect(countTags(make('<div><p>a</p><div><p><i>x</i></p></div></div>'))).toEqual({ div: 2, p: 2, i: 1 });
});
test('nothing inside', () => {
  expect(countTags(make('only text'))).toEqual({});
});`,
    hints: [
      'Handle one child: count it, then do the same with its own children.',
      'Pass the same `counts` object down.',
    ],
    explanation:
      'Walking a tree is the most natural use of recursion: do something with a node, then call yourself for its children. The DOM is asked for this in many interviews.',
  },
] satisfies Exercise[];
