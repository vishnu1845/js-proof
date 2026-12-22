import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'money-to-primitive',
    kind: 'write',
    title: 'A Money object that converts itself',
    level: 'medium',
    interview: true,
    prompt:
      "Write a class `Money` with `constructor(amount, currency)`. Using `Symbol.toPrimitive`, make it convert to the plain `amount` for number and default hints (so `+m`, `m * 2`, `m + 1` and `m > 100` work), and to `'<amount with 2 decimals> <currency>'` for the string hint (template literals, `String(m)`). Also make `Object.prototype.toString.call(m)` give `'[object Money]'`.",
    starter: `class Money {
  constructor(amount, currency) {
    this.amount = amount;
    this.currency = currency;
  }
  toString() {
    return 'Money';
  }
}
`,
    solution: `class Money {
  constructor(amount, currency) {
    this.amount = amount;
    this.currency = currency;
  }

  [Symbol.toPrimitive](hint) {
    if (hint === 'string') return \`\${this.amount.toFixed(2)} \${this.currency}\`;
    return this.amount; // 'number' and 'default'
  }

  get [Symbol.toStringTag]() {
    return 'Money';
  }
}
`,
    tests: `const pay = new Money(250, 'gold');
test('number and default hints', () => {
  expect(+pay).toBe(250);
  expect(pay * 2).toBe(500);
  expect(pay + 1).toBe(251);
  expect(pay > 100).toBe(true);
});
test('string hint', () => {
  expect(\`\${pay}\`).toBe('250.00 gold');
  expect(String(new Money(1.5, 'silver'))).toBe('1.50 silver');
});
test('toStringTag', () => {
  expect(Object.prototype.toString.call(pay)).toBe('[object Money]');
});`,
    hints: [
      'Define a method with the computed key `[Symbol.toPrimitive](hint)`.',
      "Return the string format only when `hint === 'string'`.",
      'A getter `get [Symbol.toStringTag]()` sets the `[object X]` label.',
    ],
    explanation:
      'Every conversion of the object goes through `Symbol.toPrimitive` with a hint describing the context, so one method controls maths, comparisons and string output. `Symbol.toStringTag` customises the label that `Object.prototype.toString` builds.',
  },
  {
    id: 'hint-puzzle',
    kind: 'predict',
    title: 'Which hint?',
    level: 'hard',
    prompt: 'What does this code log?',
    starter: `const hints = [];
const wall = {
  [Symbol.toPrimitive](hint) {
    hints.push(hint);
    return hint === 'string' ? 'Rose' : 50;
  },
};

const results = [wall + 1, \`\${wall}\`, wall * 2, wall == 50, String(wall), [wall].join('')];
console.log(results);
console.log(hints);

class Titan {
  static [Symbol.hasInstance](value) {
    return typeof value === 'object' && value !== null && 'height' in value;
  }
}
console.log({ height: 15 } instanceof Titan, new Titan() instanceof Titan);`,
    solution: `// + and == use 'default' (→ 50). Template literals, String() and join use 'string'. * uses 'number'.
// hasInstance replaces instanceof: any object with a height counts, and a real Titan without one doesn't.`,
    output: [
      "[51, 'Rose', 100, true, 'Rose', 'Rose']",
      "['default', 'string', 'number', 'default', 'string', 'string']",
      'true false',
    ],
    hints: [
      "`+` and `==` don\u2019t know whether you want a number or a string, so they use `'default'`.",
      '`instanceof` calls the right side\u2019s `Symbol.hasInstance` method if it has one.',
    ],
    explanation:
      "Each operation passes the hint that matches its intent; the ambiguous `+` and `==` pass `'default'`. A static `Symbol.hasInstance` completely replaces the normal prototype check, so `instanceof` can mean whatever the class decides.",
  },
] satisfies Exercise[];
