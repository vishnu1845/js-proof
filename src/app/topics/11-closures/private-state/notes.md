## Definition

**Private state** is data that only certain functions can reach. A closure gives you that.

A [[closure]] gives it for free: keep the data in a variable inside a function, and hand out only the functions that use it. No other code can reach the variable at all.

## Example

`balance` lives in `createAccount`'s [[scope|scope]]. The returned methods can use it; nothing else can:

```js run
function createAccount(owner) {
  let balance = 0;

  return {
    owner,
    deposit(amount) {
      if (amount <= 0) throw new RangeError('A deposit must be more than 0');
      balance += amount;
      return balance;
    },
    getBalance: () => balance,
  };
}

const account = createAccount('Mikasa');
account.deposit(500);
account.balance = 1000000; // just adds a new, unrelated property

console.log(account.getBalance());
console.log(account.balance);
```

```output
500
1000000
```

## How it works

`balance` is a **variable**, not a property of the object. Writing `account.balance = …` creates a brand-new property; the real balance in the closure doesn't change. The only way in is through `deposit`, which can check every change first (no negative deposits).

Every call of `createAccount` makes new variables, so every account has its own, separate balance:

```js run
function createAccount() {
  let balance = 0;
  return {
    deposit: (amount) => (balance += amount),
    getBalance: () => balance,
  };
}

const naruto = createAccount();
const sasuke = createAccount();
naruto.deposit(300);

console.log(naruto.getBalance(), sasuke.getBalance());
```

```output
300 0
```

Since ES2022, classes have their own private fields with `#`. They solve the same problem:

```js run
class Account {
  #balance = 0;

  deposit(amount) {
    this.#balance += amount;
    return this.#balance;
  }
}

const account = new Account();
account.deposit(200);

console.log(account.deposit(100));
console.log(Object.keys(account));
```

```output
300
[]
```

## Key points

- **Truly private:** no property, no reflection trick and no debugger API in your code can read a closure variable from outside.
- **Validation in one place:** every change goes through your functions, so they can refuse bad values.
- **Per call:** each factory call creates fresh state; objects never share it by accident.
- **Closures vs `#private`:** a factory creates new copies of its methods for every object; class methods are shared on the prototype. For thousands of objects, classes use less memory. For a few, pick whichever reads better.
- **Interview classic:** "How do you make a private variable in JavaScript?" Answer with both: a closure (works everywhere) and `#private` fields (ES2022).

## Remember

- Keep data in a variable, return only the functions that use it: that's private state.
- Assigning a property with the same name doesn't touch the closure's variable.
