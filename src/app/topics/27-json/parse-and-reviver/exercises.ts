import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'date-reviver',
    kind: 'write',
    title: 'Dates that come back',
    level: 'medium',
    interview: true,
    prompt:
      'Write `parseWithDates(text)`. Every text in the form `2026-12-23T10:30:00.000Z` becomes a `Date`. All other texts stay as they are, also ones that only contain a date somewhere.',
    starter: `function parseWithDates(text) {
  return JSON.parse(text, (key, value) => new Date(value));
}
`,
    solution: `const ISO = /^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?Z$/;

function parseWithDates(text) {
  return JSON.parse(text, (key, value) =>
    typeof value === 'string' && ISO.test(value) ? new Date(value) : value,
  );
}
`,
    tests: `test('dates at every level', () => {
  const data = { at: new Date(0), list: [{ end: new Date(1000) }] };
  const back = parseWithDates(JSON.stringify(data));
  expect(back.at).toBeInstanceOf(Date);
  expect(back.at.getTime()).toBe(0);
  expect(back.list[0].end.getTime()).toBe(1000);
});
test('everything else stays', () => {
  const text = '{"n":5,"s":"hi","b":true,"x":null,"y":"2026","m":"on 2026-12-23T10:30:00.000Z we met"}';
  expect(parseWithDates(text)).toEqual(JSON.parse(text));
});`,
    hints: [
      'First check that the value is a text.',
      'A regular expression with `^` and `$` checks the whole text.',
    ],
    explanation:
      'JSON has no dates, so the reader must decide what is one. The `^…$` makes sure that a sentence with a date inside stays a sentence.',
  },
] satisfies Exercise[];
