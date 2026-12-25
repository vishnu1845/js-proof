import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'defaults-at-call-time',
    kind: 'predict',
    title: 'Default parameters run at call time',
    level: 'hard',
    interview: true,
    prompt: 'What does this code log?',
    starter: `let rank = 'Genin';

function promote(name, newRank = rank, log = []) {
  log.push(\`\${name}: \${newRank}\`);
  return log;
}

console.log(promote('Naruto'));
rank = 'Chunin';
console.log(promote('Shikamaru'));
console.log(promote('Kakashi', null));
console.log(promote('Guy', undefined, ['start']));`,
    solution: `// The default reads rank when the call happens: 'Genin', then 'Chunin'.
// log = [] is a fresh array each call, so earlier entries don't pile up.
// null is a real value: no default. undefined triggers the default. A passed array is used.`,
    output: [
      "['Naruto: Genin']",
      "['Shikamaru: Chunin']",
      "['Kakashi: null']",
      "['start', 'Guy: Chunin']",
    ],
    hints: [
      'Default expressions are evaluated each time the function is called.',
      'Only `undefined` uses the default.',
    ],
    explanation:
      'Defaults aren\u2019t computed once when the function is defined: `rank` is read on each call, and `[]` makes a new array each time. `null` counts as a value, while `undefined` falls back to the default.',
  },
  {
    id: 'paginate',
    kind: 'write',
    title: 'paginate with defaults',
    level: 'medium',
    prompt:
      'Write `paginate(items, page = 1, perPage = 3)` that returns the items for that page (pages start at 1). `perPage` should default to 3 and `page` to 1, but passing `0` must not be replaced by a default.',
    starter: `function paginate(items, page, perPage) {
  page = page || 1;
  perPage = perPage || 3;
  return items.slice((page - 1) * perPage, page * perPage);
}
`,
    solution: `function paginate(items, page = 1, perPage = 3) {
  return items.slice((page - 1) * perPage, page * perPage);
}
`,
    tests: `const ninjas = ['Naruto', 'Sasuke', 'Sakura', 'Kakashi', 'Lee', 'Neji', 'Tenten'];
test('defaults to the first page of 3', () => {
  expect(paginate(ninjas)).toEqual(['Naruto', 'Sasuke', 'Sakura']);
});
test('other pages', () => {
  expect(paginate(ninjas, 3)).toEqual(['Tenten']);
  expect(paginate(ninjas, 2, 2)).toEqual(['Sakura', 'Kakashi']);
});
test('undefined uses the default', () => {
  expect(paginate(ninjas, undefined, 1)).toEqual(['Naruto']);
});
test('a perPage of 0 is respected', () => {
  expect(paginate(ninjas, 1, 0)).toEqual([]);
});`,
    hints: [
      'Default parameters apply only when the argument is `undefined`, so `0` stays `0`. `||` would replace it.',
    ],
    explanation:
      'With `perPage || 3`, a deliberate `0` became `3`. Default parameters only fill in `undefined`, which is exactly "not given".',
  },
] satisfies Exercise[];
