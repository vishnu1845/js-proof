import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'fix-missing-break',
    kind: 'fix',
    title: 'Fix the fall-through bug',
    level: 'easy',
    prompt:
      '`ticketPrice(age)` should return 0 for a baby, 50 for a child, 100 for an adult and 70 for a senior. Every category comes out wrong. Fix the `switch`.',
    starter: `function ticketPrice(age) {
  let category = age < 3 ? 'baby' : age < 13 ? 'child' : age < 60 ? 'adult' : 'senior';
  let price;
  switch (category) {
    case 'baby':
      price = 0;
    case 'child':
      price = 50;
    case 'adult':
      price = 100;
    case 'senior':
      price = 70;
  }
  return price;
}
`,
    solution: `function ticketPrice(age) {
  const category = age < 3 ? 'baby' : age < 13 ? 'child' : age < 60 ? 'adult' : 'senior';
  switch (category) {
    case 'baby':
      return 0; // return ends the switch, so no fall-through
    case 'child':
      return 50;
    case 'adult':
      return 100;
    case 'senior':
      return 70;
  }
}
`,
    tests: `test('baby', () => {
  expect(ticketPrice(1)).toBe(0);
});
test('child', () => {
  expect(ticketPrice(10)).toBe(50);
});
test('adult', () => {
  expect(ticketPrice(30)).toBe(100);
});
test('senior', () => {
  expect(ticketPrice(75)).toBe(70);
});`,
    hints: [
      'Without `break` (or `return`), every case after the match runs too, so the last assignment always wins.',
    ],
    explanation:
      'Each case fell through into the next, so `price` ended as 70 every time. A `break` after each assignment, or a `return` in each case, stops at the matching one.',
  },
  {
    id: 'switch-puzzle',
    kind: 'predict',
    title: 'Strict cases and fall-through',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `function check(value) {
  const seen = [];
  switch (value) {
    case 1:
      seen.push('one');
    case '2':
      seen.push('two');
      break;
    default:
      seen.push('default');
    case 3:
      seen.push('three');
  }
  return seen;
}

console.log(check(1));
console.log(check(2));
console.log(check('2'));
console.log(check(3));`,
    solution: `// check(1): matches 1, falls into '2', then break.
// check(2): 2 !== '2' and 2 !== 3, so default runs, and falls into case 3.
// check('2'): matches '2', break.
// check(3): matches 3 directly.`,
    output: ["['one', 'two']", "['default', 'three']", "['two']", "['three']"],
    hints: [
      "Cases compare with `===`, so `2` doesn\u2019t match `'2'`.",
      '`default` falls through to the cases written after it.',
    ],
    explanation:
      'The number `2` matches no case strictly, so it lands on `default`, and since `default` isn\u2019t last and has no `break`, it falls into `case 3`. Fall-through always follows the written order.',
  },
] satisfies Exercise[];
