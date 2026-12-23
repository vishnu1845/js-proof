import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'safe-calculator',
    kind: 'write',
    title: 'Calculate without eval',
    level: 'hard',
    interview: true,
    prompt:
      'Write `calculate(text)` for formulas with numbers (also decimals), `+ - * /`, brackets and spaces. `*` and `/` come before `+` and `-`. A minus in front of a number or bracket is allowed. For everything else throw a `SyntaxError`. No `eval`.',
    starter: `function calculate(text) {
  return eval(text);
}
`,
    solution: `function calculate(text) {
  const tokens = text.match(/\\d+(?:\\.\\d+)?|\\S/g) ?? []; // numbers, or single signs
  let i = 0;

  // SUMS: the lowest level
  function sum() {
    let value = product();
    while (tokens[i] === '+' || tokens[i] === '-') {
      value = tokens[i++] === '+' ? value + product() : value - product();
    }
    return value;
  }

  // PRODUCTS: come first
  function product() {
    let value = factor();
    while (tokens[i] === '*' || tokens[i] === '/') {
      value = tokens[i++] === '*' ? value * factor() : value / factor();
    }
    return value;
  }

  // A NUMBER, A BRACKET OR A MINUS
  function factor() {
    const token = tokens[i++];
    if (token === '-') return -factor();
    if (token === '(') {
      const value = sum();
      if (tokens[i++] !== ')') throw new SyntaxError('Missing )');
      return value;
    }
    if (!/^\\d/.test(token ?? '')) throw new SyntaxError(\`Unexpected \${token ?? 'end'}\`);
    return Number(token);
  }

  const result = sum();
  if (i < tokens.length) throw new SyntaxError(\`Unexpected \${tokens[i]}\`);
  return result;
}
`,
    tests: `test('order of the operators', () => {
  expect(calculate('2 + 3 * 4')).toBe(14);
  expect(calculate('20 / 2 / 5 - 1')).toBe(1);
});
test('brackets, decimals and minus', () => {
  expect(calculate('(2 + 3) * -4')).toBe(-20);
  expect(calculate('1.5*(4-(1+1))')).toBe(3);
});
test('no code', () => {
  for (const text of ['', '2 +', '(1', '1 2', 'alert(1)', 'globalThis', '2 ** 3', '1..2']) {
    expect(() => calculate(text)).toThrow(SyntaxError);
  }
});`,
    hints: [
      'Cut the text into tokens first: `text.match(/\\d+(?:\\.\\d+)?|\\S/g)`.',
      'Three functions that call each other: `sum` → `product` → `factor`.',
      '`factor` handles a number, a minus, or a bracket, which contains a `sum` again.',
    ],
    explanation:
      'Such a parser is called "recursive descent". The levels give you the order of the operators for free. And it can only calculate: `alert(1)` is just a syntax error.',
  },
] satisfies Exercise[];
