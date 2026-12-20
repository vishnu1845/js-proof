import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'polyfill-at',
    kind: 'polyfill',
    title: 'Write at() yourself',
    level: 'medium',
    interview: true,
    prompt:
      'Write `at(list, index)`, which works like `list.at(index)` (ES2022) without using `.at`. A negative index counts from the end. An index outside the list gives `undefined`. A decimal index is cut to a whole number (`1.7` → `1`).',
    starter: `function at(list, index) {
  return list[index];
}
`,
    solution: `function at(list, index) {
  const whole = Math.trunc(index) || 0; // 1.7 → 1, -1.2 → -1, NaN → 0
  const position = whole < 0 ? list.length + whole : whole;
  if (position < 0 || position >= list.length) return undefined;
  return list[position];
}
`,
    tests: `const team = ['Naruto', 'Sasuke', 'Sakura'];
test('a positive index works like list[index]', () => {
  expect(at(team, 0)).toBe('Naruto');
  expect(at(team, 2)).toBe('Sakura');
});
test('-1 is the last item', () => {
  expect(at(team, -1)).toBe('Sakura');
});
test('-3 is the first item', () => {
  expect(at(team, -3)).toBe('Naruto');
});
test('outside the list gives undefined', () => {
  expect(at(team, 3)).toBeUndefined();
  expect(at(team, -4)).toBeUndefined();
});
test('a decimal index is cut to a whole number', () => {
  expect(at(team, 1.7)).toBe('Sasuke');
  expect(at(team, -1.2)).toBe('Sakura');
});
test('gives the same results as the real .at()', () => {
  const numbers = [10, 20, 30, 40];
  for (const index of [-5, -4, -1, 0, 1, 3, 4, 2.9, -2.1]) {
    expect(at(numbers, index)).toBe(numbers.at(index));
  }
});`,
    hints: [
      'For a negative index, the position is `list.length + index`: `-1` becomes the last position.',
      '`Math.trunc` cuts the decimal part: `Math.trunc(1.7)` is `1` and `Math.trunc(-1.2)` is `-1`.',
      'After working out the position, return `undefined` if it is below 0 or at least `list.length`.',
    ],
    explanation:
      '`.at()` truncates the index to a whole number, adds `length` to negative ones, and returns `undefined` outside the list. Writing a polyfill like this is how older browsers get new methods.',
  },
  {
    id: 'smoosh',
    kind: 'predict',
    title: 'flat or flatten?',
    level: 'easy',
    prompt: 'What does this log?',
    starter: `console.log(typeof [].flat);
console.log(typeof [].flatten);
console.log([1, [2, [3]]].flat());`,
    solution: `// The method is called flat (ES2019). There is no flatten.
// flat() goes one level deep by default.`,
    output: ['function', 'undefined', '[1, 2, [3]]'],
    hints: [
      'Only one of these two names exists. `flat()` without an argument goes one level deep.',
    ],
    explanation:
      'The proposal was first called `flatten`, but an old library (MooTools) had already added a different `flatten` to arrays, and the new one would have broken real websites. So it shipped as `flat` (ES2019). The web never breaks old sites.',
  },
] satisfies Exercise[];
