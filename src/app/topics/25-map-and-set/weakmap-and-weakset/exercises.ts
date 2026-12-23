import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'weakmap-private',
    kind: 'write',
    title: 'Private data with a WeakMap',
    level: 'medium',
    interview: true,
    prompt:
      'Before `#private` fields, libraries hid data in a `WeakMap`. Write `createAccount(owner)` that returns `{ owner }` and nothing more, plus `deposit(account, amount)` and `getBalance(account)`. The balance starts at `0` and must not be visible on the object. An object that isn’t an account throws a `TypeError`.',
    starter: `const balances = new WeakMap();

function createAccount(owner) {
  return { owner, balance: 0 };
}

function deposit(account, amount) {
  account.balance += amount;
}

function getBalance(account) {
  return account.balance;
}
`,
    solution: `const balances = new WeakMap();

function createAccount(owner) {
  const account = { owner };
  balances.set(account, 0);
  return account;
}

function getBalance(account) {
  if (!balances.has(account)) throw new TypeError('Not an account');
  return balances.get(account);
}

function deposit(account, amount) {
  balances.set(account, getBalance(account) + amount);
}
`,
    tests: `test('starts at 0 and adds deposits', () => {
  const account = createAccount('Nami');
  expect(getBalance(account)).toBe(0);
  deposit(account, 100);
  deposit(account, 50);
  expect(getBalance(account)).toBe(150);
});
test('the balance is not on the object', () => {
  const account = createAccount('Nami');
  deposit(account, 100);
  expect(Object.keys(account)).toEqual(['owner']);
  expect(account.balance).toBe(undefined);
});
test('accounts do not share a balance', () => {
  const a = createAccount('Nami');
  const b = createAccount('Nami');
  deposit(a, 10);
  expect(getBalance(b)).toBe(0);
});
test('other objects are not accounts', () => {
  expect(() => getBalance({ owner: 'Buggy' })).toThrow(TypeError);
  expect(() => deposit({ owner: 'Buggy' }, 5)).toThrow(TypeError);
});`,
    hints: [
      'The account object is the key, the balance is the value.',
      '`deposit` reads the old balance and stores the new one.',
      '`has` tells you if an object is a real account.',
    ],
    explanation:
      'The balance lives next to the object, not on it. Only code that can reach `balances` can read it. And when an account is no longer used, its entry can be cleaned up.',
  },
  {
    id: 'weakmap-puzzle',
    kind: 'predict',
    title: 'What a WeakMap can’t do',
    level: 'easy',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const weak = new WeakMap();
const key = {};

weak.set(key, 'found');
console.log(weak.get(key), weak.get({}));
console.log(weak.size, 'keys' in weak);

try {
  weak.set('text', 1);
} catch (error) {
  console.log(error.name);
}`,
    solution: `// The same object is found, a new {} is another key.
// There is no size and no keys(). A string can't be a key.`,
    output: ['found undefined', 'undefined false', 'TypeError'],
    hints: [
      '`{}` in the second `get` is a new object.',
      'Could a `WeakMap` tell you how many entries it has?',
    ],
    explanation:
      'Entries can disappear at any time, so a `WeakMap` has no `size` and no list of keys. And only things that can be cleaned up, like objects, can be keys.',
  },
] satisfies Exercise[];
