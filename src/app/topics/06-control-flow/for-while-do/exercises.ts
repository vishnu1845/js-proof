import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'fizzbuzz',
    kind: 'write',
    title: 'FizzBuzz, returning an array',
    level: 'easy',
    interview: true,
    prompt:
      "Write `fizzBuzz(n)` that returns an array for the numbers 1 to n: `'FizzBuzz'` for multiples of 3 and 5, `'Fizz'` for multiples of 3, `'Buzz'` for multiples of 5, and the number itself otherwise.",
    starter: `function fizzBuzz(n) {
  const result = [];
  return result;
}
`,
    solution: `function fizzBuzz(n) {
  const result = [];
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) result.push('FizzBuzz'); // check the combined case first
    else if (i % 3 === 0) result.push('Fizz');
    else if (i % 5 === 0) result.push('Buzz');
    else result.push(i);
  }
  return result;
}
`,
    tests: `test('the first 15', () => {
  expect(fizzBuzz(15)).toEqual([
    1, 2, 'Fizz', 4, 'Buzz', 'Fizz', 7, 8, 'Fizz', 'Buzz', 11, 'Fizz', 13, 14, 'FizzBuzz',
  ]);
});
test('length is n', () => {
  expect(fizzBuzz(100)).toHaveLength(100);
  expect(fizzBuzz(100)[99]).toBe('Buzz');
});
test('zero gives an empty array', () => {
  expect(fizzBuzz(0)).toEqual([]);
});`,
    hints: [
      'Loop with `for (let i = 1; i <= n; i++)`.',
      'Check divisibility by 15 (both 3 and 5) before checking 3 or 5 alone.',
    ],
    explanation:
      'The loop runs from 1 to n inclusive (`<=`). The combined case must come first in the `if` chain; otherwise 15 would stop at the "Fizz" branch.',
  },
  {
    id: 'fix-off-by-one',
    kind: 'fix',
    title: 'Fix the off-by-one loop',
    level: 'easy',
    prompt:
      "`pairs(items)` should return each item paired with the next one: `pairs(['a', 'b', 'c'])` is `[['a', 'b'], ['b', 'c']]`. It adds an extra pair with `undefined`. Fix the loop.",
    starter: `function pairs(items) {
  const result = [];
  for (let i = 0; i < items.length; i++) {
    result.push([items[i], items[i + 1]]);
  }
  return result;
}
`,
    solution: `function pairs(items) {
  const result = [];
  // the last item has no next one, so stop one early
  for (let i = 0; i < items.length - 1; i++) {
    result.push([items[i], items[i + 1]]);
  }
  return result;
}
`,
    tests: `test('three items make two pairs', () => {
  expect(pairs(['a', 'b', 'c'])).toEqual([
    ['a', 'b'],
    ['b', 'c'],
  ]);
});
test('two items make one pair', () => {
  expect(pairs(['Naruto', 'Sasuke'])).toEqual([['Naruto', 'Sasuke']]);
});
test('fewer than two items make none', () => {
  expect(pairs(['solo'])).toEqual([]);
  expect(pairs([])).toEqual([]);
});`,
    hints: [
      'When `i` is the last index, `items[i + 1]` is `undefined`. Where should the loop stop?',
    ],
    explanation:
      'Each round reads `items[i + 1]`, so `i` may only go up to `length - 2`. The condition `i < items.length - 1` stops one round earlier.',
  },
] satisfies Exercise[];
