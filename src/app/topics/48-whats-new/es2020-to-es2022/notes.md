## Definition

These years made code safer and shorter: **`?.`** and **`??`** (ES2020), **`??=`** and `replaceAll` (ES2021), **[[private-field|private fields]] `#x`**, `at()` and **top-level `await`** (ES2022).

## Example

```js run
const user = { name: 'Nami', settings: { volume: 0 } };

console.log(user.address?.city); // no crash
console.log(user.settings.volume ?? 50, user.settings.volume || 50); // 0 is a real value

user.settings.theme ??= 'dark';
console.log(user.settings);
```

```output
undefined
0 50
{volume: 0, theme: 'dark'}
```

## How it works

| Year       | New                                                                                                              |
| ---------- | ---------------------------------------------------------------------------------------------------------------- |
| **ES2020** | `?.`, `??`, `BigInt`, `Promise.allSettled`, `import()`, `globalThis`, `matchAll`, `import.meta`                  |
| **ES2021** | `??=`, `\|\|=`, `&&=`, `replaceAll`, `Promise.any`, `1_000_000`, `WeakRef`                                       |
| **ES2022** | class fields, `#private`, `static {}`, top-level `await`, `at()`, `Object.hasOwn`, `error.cause`, regex `d` flag |

```js run
class Account {
  #balance = 0; // really private
  static bank = 'Berry Bank';

  deposit(amount) {
    this.#balance += amount;
    return this;
  }
  get balance() {
    return this.#balance;
  }
}

const account = new Account().deposit(1_000);
console.log(account.balance, Object.keys(account), Account.bank);
console.log(['a', 'b', 'c'].at(-1), 'a-b-c'.replaceAll('-', '+'));
```

```output
1000 [] Berry Bank
c a+b+c
```

**An error with its reason:** wrap a technical error in a clear one, and don't lose the original:

```js run
try {
  try {
    JSON.parse('{oops');
  } catch (error) {
    throw new Error('Settings could not be loaded', { cause: error });
  }
} catch (error) {
  console.log(error.message, '←', error.cause.name);
}
```

```output
Settings could not be loaded ← SyntaxError
```

## Key points

- **`??` looks only at `null` and `undefined`.** `||` also at `0`, `''` and `false`.
- **`?.` isn't for everything.** If something must be there, let it crash. Otherwise you hide a bug.
- **`#name` is checked by the language,** `_name` is only a polite request.

## Remember

- 2020 `?.` and `??`, 2021 `??=`, 2022 `#private`, `at`, top-level `await`.
