import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'spread-order-puzzle',
    kind: 'predict',
    title: 'Spread order overriding keys',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const base = { name: 'Goku', form: 'base', power: 1 };
const ssj = { form: 'SSJ', power: 50 };

const a = { ...base, ...ssj };
const b = { ...ssj, ...base };
const c = { power: 0, ...base, form: 'SSJ3' };
const d = { ...base, ...null, ...(false && { form: 'hidden' }), ...{ extra: true } };

console.log(a.form, a.power, b.form, b.power);
console.log(c, Object.keys(d));`,
    solution: `// a: ssj comes last, so its form and power win. b: base comes last.
// c: power is listed first (keeps that position), then base overwrites its value; form is overridden last.
// null and false add nothing to an object.`,
    output: [
      'SSJ 50 base 1',
      "{power: 1, name: 'Goku', form: 'SSJ3'} ['name', 'form', 'power', 'extra']",
    ],
    hints: [
      'Properties are applied left to right; the last value wins.',
      'A key keeps the position where it first appeared.',
      'Spreading `null` or `false` into an object adds nothing.',
    ],
    explanation:
      'Object spread copies properties in order, so later sources override earlier ones, while each key stays in the slot where it first appeared. Non-object values like `null` or `false` are ignored, which is what makes conditional spreads work.',
  },
  {
    id: 'insert-at',
    kind: 'write',
    title: 'insertAt(list, index, ...items)',
    level: 'easy',
    prompt:
      'Write `insertAt(list, index, ...items)` that returns a **new** array with `items` inserted before position `index`, without changing `list`. Use spread.',
    starter: `function insertAt(list, index, ...items) {
  list.splice(index, 0, ...items);
  return list;
}
`,
    solution: `function insertAt(list, index, ...items) {
  return [...list.slice(0, index), ...items, ...list.slice(index)];
}
`,
    tests: `const team = ['Goku', 'Vegeta', 'Gohan'];
test('inserts in the middle', () => {
  expect(insertAt(team, 1, 'Piccolo')).toEqual(['Goku', 'Piccolo', 'Vegeta', 'Gohan']);
});
test('inserts several items at the ends', () => {
  expect(insertAt(team, 0, 'Krillin', 'Yamcha')).toEqual(['Krillin', 'Yamcha', 'Goku', 'Vegeta', 'Gohan']);
  expect(insertAt(team, 3, 'Trunks')).toEqual(['Goku', 'Vegeta', 'Gohan', 'Trunks']);
});
test('does not change the original', () => {
  insertAt(team, 1, 'Cell');
  expect(team).toEqual(['Goku', 'Vegeta', 'Gohan']);
  expect(insertAt(team, 1) === team).toBe(false);
});`,
    hints: [
      '`splice` changes the array; `slice` copies part of it.',
      'Build `[...before, ...items, ...after]`.',
    ],
    explanation:
      'Two `slice` calls copy the parts around the insertion point, and spread joins them with the new items into a fresh array. (`list.toSpliced(index, 0, ...items)`, ES2023, does the same in one call.)',
  },
] satisfies Exercise[];
