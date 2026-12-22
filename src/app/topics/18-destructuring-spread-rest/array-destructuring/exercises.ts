import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'array-destructuring-puzzle',
    kind: 'predict',
    title: 'Positions and defaults',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log? (A caught error logs its name.)',
    starter: `const [a, , b = 'B', c = 'C'] = ['Goku', 'Vegeta', null];
console.log(a, b, c);

const [x, y = x + '!'] = ['Kame'];
console.log(x, y);

const [[first], second] = [['Bulma', 'Chi-Chi'], 'Videl'];
console.log(first, second);

try {
  const [z] = { 0: 'not iterable' };
  console.log(z);
} catch (error) {
  console.log(error.name);
}`,
    solution: `// The hole skips 'Vegeta'. b gets null (not undefined, so no default). c is missing: default.
// y's default uses x, which is already set.
// The first item is itself destructured. Plain objects aren't iterable: TypeError.`,
    output: ['Goku null C', 'Kame Kame!', 'Bulma Videl', 'TypeError'],
    hints: [
      'A default only replaces `undefined`, and a missing item is `undefined`.',
      'Array patterns need an iterable; a plain object isn\u2019t one.',
    ],
    explanation:
      'Positions are filled in order, holes skip items, and defaults fire only for `undefined`. Defaults can use variables declared earlier in the same pattern. Destructuring a non-iterable with an array pattern throws.',
  },
  {
    id: 'parse-version',
    kind: 'write',
    title: 'parseVersion(text)',
    level: 'easy',
    prompt:
      "Write `parseVersion(text)` that turns `'2.10.3'` into `{ major: 2, minor: 10, patch: 3 }` (numbers). Missing parts default to `0`: `'4'` gives `{ major: 4, minor: 0, patch: 0 }`. Use array destructuring.",
    starter: `function parseVersion(text) {
  const parts = text.split('.');
  return { major: parts[0], minor: parts[1], patch: parts[2] };
}
`,
    solution: `function parseVersion(text) {
  const [major, minor = 0, patch = 0] = text.split('.').map(Number);
  return { major, minor, patch };
}
`,
    tests: `test('full versions', () => {
  expect(parseVersion('2.10.3')).toEqual({ major: 2, minor: 10, patch: 3 });
  expect(parseVersion('0.0.1')).toEqual({ major: 0, minor: 0, patch: 1 });
});
test('missing parts default to 0', () => {
  expect(parseVersion('4')).toEqual({ major: 4, minor: 0, patch: 0 });
  expect(parseVersion('4.2')).toEqual({ major: 4, minor: 2, patch: 0 });
});`,
    hints: [
      "`text.split('.').map(Number)` gives an array of numbers.",
      'Destructure it with defaults: `const [major, minor = 0, patch = 0] = …`.',
    ],
    explanation:
      'Splitting and converting gives an array; destructuring names its positions, and the defaults fill in parts the string didn\u2019t have (they\u2019re `undefined`). Shorthand properties then build the result.',
  },
] satisfies Exercise[];
