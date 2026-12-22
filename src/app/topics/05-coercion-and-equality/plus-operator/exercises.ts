import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'plus-chain',
    kind: 'predict',
    title: 'Left to right',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log? Strings show with quotes inside the array.',
    starter: `console.log([1 + 2 + '3' + 4, '5' - 2 + '1', true + 1 + '1', null + 1, undefined + 1]);`,
    solution: `// 1 + 2 = 3, 3 + '3' = '33', '33' + 4 = '334'
// '5' - 2 = 3, 3 + '1' = '31'
// true + 1 = 2, 2 + '1' = '21'
// null + 1: null → 0, so 1
// undefined + 1: undefined → NaN`,
    output: ["['334', '31', '21', 1, NaN]"],
    hints: [
      'Work one `+` at a time, from left to right. As soon as a string appears, every later `+` joins.',
      '`-` always does maths. `null` becomes 0, `undefined` becomes `NaN`, `true` becomes 1.',
    ],
    explanation:
      'Each `+` decides on its own: numbers add until a string shows up, then everything joins. `-` converts to numbers. `null` is 0 and `undefined` is `NaN` in maths.',
  },
  {
    id: 'fix-cart-total-input',
    kind: 'fix',
    title: 'Fix the cart total',
    level: 'easy',
    prompt:
      '`addToTotal(total, inputValue)` adds a price typed into a form (a string like `"120"`) to a numeric `total`. It returns `"100120"` instead of `220`. Fix it.',
    starter: `function addToTotal(total, inputValue) {
  return total + inputValue;
}
`,
    solution: `function addToTotal(total, inputValue) {
  return total + Number(inputValue); // convert the text before adding
}
`,
    tests: `test('adds a typed price to the total', () => {
  expect(addToTotal(100, '120')).toBe(220);
});
test('works with decimals', () => {
  expect(addToTotal(10, '2.5')).toBe(12.5);
});
test('the result is a number', () => {
  expect(typeof addToTotal(0, '5')).toBe('number');
});`,
    hints: ['Form values are strings. What does `+` do when one side is a string?'],
    explanation:
      "`100 + '120'` joins text because one side is a string. Converting the input with `Number()` (or unary `+`) first makes `+` add.",
  },
] satisfies Exercise[];
