import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'get-path',
    kind: 'write',
    title: 'getPath(obj, path, fallback)',
    level: 'medium',
    interview: true,
    prompt:
      "Write `getPath(obj, path, fallback)` that reads a nested value by a dot-separated path, like `'village.leader.name'`. Array indexes work as path parts too (`'team.0'`). If any step is missing, return `fallback` (which defaults to `undefined`). It must never throw.",
    starter: `function getPath(obj, path, fallback) {
  let current = obj;
  for (const key of path.split('.')) {
    current = current.key;
  }
  return current;
}
`,
    solution: `function getPath(obj, path, fallback) {
  let current = obj;
  for (const key of path.split('.')) {
    if (current === null || current === undefined) return fallback; // can't go deeper
    current = current[key]; // bracket: the key is in a variable
  }
  return current === undefined ? fallback : current;
}
`,
    tests: `const data = { village: { leader: { name: 'Tsunade' }, team: ['Naruto', 'Sakura'] }, zero: 0 };
test('reads nested values', () => {
  expect(getPath(data, 'village.leader.name')).toBe('Tsunade');
  expect(getPath(data, 'village.team.1')).toBe('Sakura');
});
test('missing steps give the fallback', () => {
  expect(getPath(data, 'village.council.name')).toBeUndefined();
  expect(getPath(data, 'village.council.name', 'none')).toBe('none');
});
test('falsy values are real values', () => {
  expect(getPath(data, 'zero', 99)).toBe(0);
});
test('never throws', () => {
  expect(() => getPath(null, 'a.b')).not.toThrow();
  expect(getPath({ a: null }, 'a.b.c', 'x')).toBe('x');
});`,
    hints: [
      '`current.key` reads a property called "key"; use `current[key]`.',
      'Before each step, stop with `fallback` if `current` is `null` or `undefined`.',
      'Only use the fallback for `undefined`, so `0` stays `0`.',
    ],
    explanation:
      'Each path part is in a variable, so it needs bracket access. Checking for `null`/`undefined` before every step stops the walk instead of throwing, and comparing with `undefined` keeps falsy values like `0`.',
  },
  {
    id: 'dot-vs-bracket',
    kind: 'predict',
    title: 'Dot vs bracket',
    level: 'medium',
    prompt: 'What does this code log?',
    starter: `const rank = 'genin';
const scores = { genin: 10, rank: 99, 2: 'two', true: 'yes' };
const a = {};
const b = {};

scores[a] = 'first object';
scores[b] = 'second object';

console.log(scores.rank, scores[rank], scores['ra' + 'nk']);
console.log(scores[1 + 1], scores[true], scores[a]);`,
    solution: `// scores.rank is the property named "rank": 99. scores[rank] uses 'genin': 10. 'ra' + 'nk' is 'rank': 99.
// 1 + 1 is 2 → '2'. true → 'true'.
// Both a and b become '[object Object]', so b overwrote a.`,
    output: ['99 10 99', 'two yes second object'],
    hints: [
      'Brackets evaluate the expression and convert the result to a string.',
      'What string do two different empty objects turn into?',
    ],
    explanation:
      'Dot uses the written name; brackets use the computed value, converted with `String()`. Every plain object converts to `"[object Object]"`, so using objects as keys makes them overwrite each other.',
  },
] satisfies Exercise[];
