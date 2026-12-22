import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'parse-api-response',
    kind: 'write',
    title: 'Parse a nested API response',
    level: 'medium',
    interview: true,
    prompt:
      "Write `parseProfile(response)` returning `{ name, city, followers, firstTag }` from `response.data.user`: `name` from `user.name`, `city` from `user.location.city` (default `'unknown'`), `followers` from `user.stats.followers` (default `0`), and `firstTag` from the first item of `user.tags` (default `'none'`). Any of `location`, `stats` or `tags` may be missing. Use nested destructuring with defaults.",
    starter: `function parseProfile(response) {
  const user = response.data.user;
  return {
    name: user.name,
    city: user.location.city,
    followers: user.stats.followers,
    firstTag: user.tags[0],
  };
}
`,
    solution: `function parseProfile(response) {
  const {
    data: {
      user: {
        name,
        location: { city = 'unknown' } = {},
        stats: { followers = 0 } = {},
        tags: [firstTag = 'none'] = [],
      },
    },
  } = response;
  return { name, city, followers, firstTag };
}
`,
    tests: `test('a full response', () => {
  const response = {
    data: { user: { name: 'Bulma', location: { city: 'West City' }, stats: { followers: 900 }, tags: ['science', 'cars'] } },
  };
  expect(parseProfile(response)).toEqual({ name: 'Bulma', city: 'West City', followers: 900, firstTag: 'science' });
});
test('missing levels use defaults', () => {
  expect(parseProfile({ data: { user: { name: 'Yamcha' } } })).toEqual({
    name: 'Yamcha',
    city: 'unknown',
    followers: 0,
    firstTag: 'none',
  });
});
test('present levels with missing values', () => {
  const response = { data: { user: { name: 'Tien', location: {}, stats: { followers: 0 }, tags: [] } } };
  expect(parseProfile(response)).toEqual({ name: 'Tien', city: 'unknown', followers: 0, firstTag: 'none' });
});`,
    hints: [
      'Walk down with `data: { user: { … } }`.',
      "For each optional level, add a level default: `location: { city = 'unknown' } = {}`.",
      "Arrays work the same way: `tags: [firstTag = 'none'] = []`.",
    ],
    explanation:
      'Each optional level gets `= {}` or `= []` so the inner pattern always has something to destructure, and each leaf gets its own default. One pattern then handles full, partial and missing data without a single `if`.',
  },
  {
    id: 'nested-puzzle',
    kind: 'predict',
    title: 'Paths, leaves and missing levels',
    level: 'medium',
    prompt: 'What does this code log? (A caught error logs its name.)',
    starter: `const saga = { arc: { villain: 'Cell', forms: ['Imperfect', 'Perfect'] } };

const { arc: { villain, forms: [, last] } } = saga;
console.log(villain, last, typeof arc);

{
  const { arc, arc: { forms } } = saga; // a block, so arc doesn't exist up above
  console.log(arc.villain, forms.length);
}

const { sequel: { villain: next = 'Buu' } = {} } = saga;
console.log(next);

try {
  const { sequel: { villain: other } } = saga;
  console.log(other);
} catch (error) {
  console.log(error.name);
}`,
    solution: `// arc is only a path in the first pattern, so it isn't declared there (typeof gives 'undefined').
// Listing arc on its own as well (inside the block) makes it a variable there.
// sequel is missing: the level default {} lets the value default 'Buu' apply.
// Without the level default, destructuring undefined throws.`,
    output: ['Cell Perfect undefined', 'Cell 2', 'Buu', 'TypeError'],
    hints: [
      'In `{ arc: { villain } }`, only `villain` is declared.',
      'A level default `= {}` is what stops the TypeError.',
    ],
    explanation:
      'Intermediate keys are paths unless you list them again as plain names. A missing level only works when it has its own default; without one, the inner pattern tries to read from `undefined` and throws.',
  },
] satisfies Exercise[];
