import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'money-equals',
    kind: 'write',
    title: 'Money.equals with a brand check',
    level: 'medium',
    interview: true,
    prompt:
      'Complete `Money`: it stores `#amount` and `#currency`. Add `static isMoney(value)` that returns `true` only for real `Money` objects (and `false` for anything else, including primitives, `null`, and objects faked with `Object.create(Money.prototype)`). Add `equals(other)` that returns `true` when `other` is real `Money` with the same amount and currency, and `false` otherwise, never throwing.',
    starter: `class Money {
  #amount;
  #currency;

  constructor(amount, currency) {
    this.#amount = amount;
    this.#currency = currency;
  }

  static isMoney(value) {
    return value instanceof Money;
  }

  equals(other) {
    return this.#amount === other.#amount && this.#currency === other.#currency;
  }
}
`,
    solution: `class Money {
  #amount;
  #currency;

  constructor(amount, currency) {
    this.#amount = amount;
    this.#currency = currency;
  }

  static isMoney(value) {
    return typeof value === 'object' && value !== null && #amount in value;
  }

  equals(other) {
    return Money.isMoney(other) && this.#amount === other.#amount && this.#currency === other.#currency;
  }
}
`,
    tests: `test('real Money objects', () => {
  expect(Money.isMoney(new Money(100, 'berry'))).toBe(true);
  expect(new Money(100, 'berry').equals(new Money(100, 'berry'))).toBe(true);
  expect(new Money(100, 'berry').equals(new Money(100, 'yen'))).toBe(false);
});
test('fakes and primitives', () => {
  const fake = Object.create(Money.prototype);
  expect(Money.isMoney(fake)).toBe(false);
  expect(Money.isMoney(null)).toBe(false);
  expect(Money.isMoney(100)).toBe(false);
  expect(Money.isMoney({ amount: 100 })).toBe(false);
});
test('equals never throws', () => {
  const money = new Money(1, 'berry');
  expect(money.equals(Object.create(Money.prototype))).toBe(false);
  expect(money.equals({})).toBe(false);
  expect(money.equals(undefined)).toBe(false);
});`,
    hints: [
      '`instanceof` is fooled by `Object.create(Money.prototype)`.',
      '`#amount in value` checks for the private field, but needs an object on the right.',
      'Reading `other.#amount` throws if `other` isn\u2019t real Money, so check first.',
    ],
    explanation:
      'Only the Money constructor can install `#amount`, so `#amount in value` identifies genuine instances. Guarding primitives first avoids the `TypeError` from `in`, and checking the brand before reading `other.#amount` makes `equals` safe for any input.',
  },
  {
    id: 'brand-puzzle',
    kind: 'predict',
    title: 'instanceof vs #brand',
    level: 'hard',
    prompt: 'What does this code log? (A caught error logs its name.)',
    starter: `class Ninja {
  #chakra = 100;
  static check(value) {
    return [value instanceof Ninja, #chakra in value];
  }
  static read(value) {
    try {
      return value.#chakra;
    } catch (error) {
      return error.name;
    }
  }
}
class Genin extends Ninja {}

const real = new Genin();
const disguised = Object.setPrototypeOf({}, Ninja.prototype);
const moved = Object.setPrototypeOf(new Ninja(), null);

console.log(Ninja.check(real), Ninja.check(disguised), Ninja.check(moved));
console.log(Ninja.read(real), Ninja.read(disguised));`,
    solution: `// A subclass instance gets #chakra from the Ninja constructor (via super): both true.
// disguised has the right prototype but no private field.
// moved lost its prototype but still has the field.
// Reading a private field that isn't there throws a TypeError.`,
    output: ['[true, true] [true, false] [false, true]', '100 TypeError'],
    hints: [
      '`instanceof` follows the prototype chain, which can be changed.',
      'Private fields are installed by the constructor and stay with the object.',
    ],
    explanation:
      'The two checks look at different things: `instanceof` at the current prototype chain, `#chakra in` at whether the constructor actually ran on this object. Changing prototypes fools the first but not the second, and reading a missing private field throws.',
  },
] satisfies Exercise[];
