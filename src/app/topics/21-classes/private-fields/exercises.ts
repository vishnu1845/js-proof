import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'bank-account',
    kind: 'write',
    title: 'BankAccount with a private balance',
    level: 'medium',
    interview: true,
    prompt:
      'Write a class `BankAccount` with a **private** balance. `new BankAccount(owner, initial = 0)`. `deposit(amount)` and `withdraw(amount)` return the new balance; both throw a `RangeError` for amounts that aren\u2019t positive numbers, and `withdraw` throws a `RangeError` if the balance is too low (leaving it unchanged). A read-only `balance` getter returns the balance. `transferTo(other, amount)` moves money to another account. The balance must not be visible through `Object.keys` or `JSON.stringify`.',
    starter: `class BankAccount {
  constructor(owner, initial = 0) {
    this.owner = owner;
    this.balance = initial;
  }
  deposit(amount) {
    this.balance += amount;
    return this.balance;
  }
  withdraw(amount) {
    this.balance -= amount;
    return this.balance;
  }
}
`,
    solution: `class BankAccount {
  #balance;

  constructor(owner, initial = 0) {
    this.owner = owner;
    this.#balance = initial;
  }

  #check(amount) {
    if (typeof amount !== 'number' || !(amount > 0)) throw new RangeError('amount must be positive');
  }

  get balance() {
    return this.#balance;
  }

  deposit(amount) {
    this.#check(amount);
    this.#balance += amount;
    return this.#balance;
  }

  withdraw(amount) {
    this.#check(amount);
    if (amount > this.#balance) throw new RangeError('insufficient funds');
    this.#balance -= amount;
    return this.#balance;
  }

  transferTo(other, amount) {
    this.withdraw(amount); // throws before anything moves
    other.deposit(amount);
  }
}
`,
    tests: `test('deposit and withdraw', () => {
  const account = new BankAccount('Nami', 100);
  expect(account.deposit(50)).toBe(150);
  expect(account.withdraw(30)).toBe(120);
  expect(account.balance).toBe(120);
});
test('rejects bad amounts and overdrafts', () => {
  const account = new BankAccount('Usopp', 10);
  expect(() => account.deposit(-5)).toThrow(RangeError);
  expect(() => account.deposit(0)).toThrow(RangeError);
  expect(() => account.deposit(NaN)).toThrow(RangeError);
  expect(() => account.withdraw(11)).toThrow(RangeError);
  expect(account.balance).toBe(10);
});
test('balance is private and read-only', () => {
  const account = new BankAccount('Nami', 100);
  expect(Object.keys(account)).toEqual(['owner']);
  expect(JSON.stringify(account)).toBe('{"owner":"Nami"}');
  expect(() => {
    account.balance = 1000000;
  }).toThrow(TypeError);
  expect(account.balance).toBe(100);
});
test('transfers between accounts', () => {
  const nami = new BankAccount('Nami', 100);
  const luffy = new BankAccount('Luffy');
  nami.transferTo(luffy, 40);
  expect([nami.balance, luffy.balance]).toEqual([60, 40]);
  expect(() => luffy.transferTo(nami, 1000)).toThrow(RangeError);
  expect([nami.balance, luffy.balance]).toEqual([60, 40]);
});`,
    hints: [
      'Declare `#balance;` and use `this.#balance` everywhere.',
      'A `get balance()` with no setter makes it read-only (assignment throws in strict code).',
      'Validate first, then change, so a failed withdraw doesn\u2019t touch the balance. `!(amount > 0)` also rejects `NaN`.',
    ],
    explanation:
      'The private field means the only way to change the balance is through methods that validate it. A getter without a setter exposes it read-only, and private fields don\u2019t appear in keys or JSON. `transferTo` withdraws first, so a failed transfer changes nothing.',
  },
  {
    id: 'underscore-vs-hash',
    kind: 'predict',
    title: '_convention vs #private',
    level: 'medium',
    prompt: 'What does this code log?',
    starter: `class Treasure {
  _hint = 'X marks the spot';
  #location = 'Laugh Tale';

  reveal(other) {
    return other.#location;
  }
}

const map = new Treasure();
map._hint = 'changed by anyone';
map['#location'] = 'a fake';

console.log(map._hint, Object.keys(map));
console.log(map.reveal(new Treasure()), map['#location']);`,
    solution: `// _hint is an ordinary public property: anyone can change it.
// map['#location'] creates a normal property whose name is the string "#location";
// it has nothing to do with the private field. Methods of the class can read #location on any instance.`,
    output: ["changed by anyone ['_hint', '#location']", 'Laugh Tale a fake'],
    hints: [
      'An underscore is just part of a normal property name.',
      "A string key `'#location'` is a regular property, unrelated to the private field.",
    ],
    explanation:
      'Only the `#` syntax inside the class body reaches the private field. A string key with a `#` in it is just another public property, and `_hint` is fully public. Inside the class, any instance\u2019s private field can be read.',
  },
] satisfies Exercise[];
