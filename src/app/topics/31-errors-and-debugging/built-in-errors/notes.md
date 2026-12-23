## Definition

**`SyntaxError`**: the code is written wrong. **`ReferenceError`**: the variable doesn't exist. **`TypeError`**: the operation doesn't fit the type of the value.

These are the three most common ones. A fourth is `RangeError`: a number is outside the allowed range. They all inherit from `Error` and have a `name`, a `message` and, in every engine, a `stack`.

## Example

```js run
const tests = [
  () => null.name,
  () => missingVariable,
  () => JSON.parse('{oops'),
  () => new Array(-1),
  () => decodeURIComponent('%'),
];

for (const test of tests) {
  try {
    test();
  } catch (error) {
    console.log(error.name, error instanceof Error);
  }
}
```

```output
TypeError true
ReferenceError true
SyntaxError true
RangeError true
URIError true
```

## How it works

| Type             | What it tells you             | Typical cause                                             |
| ---------------- | ----------------------------- | --------------------------------------------------------- |
| `TypeError`      | the value has the wrong type  | `undefined.name`, calling something that isn't a function |
| `ReferenceError` | this name doesn't exist (yet) | a typo, or the temporal dead zone                         |
| `SyntaxError`    | the code or JSON is not valid | a missing bracket, `JSON.parse`                           |
| `RangeError`     | a number is out of range      | endless recursion (Chrome), `new Array(-1)`               |
| `URIError`       | bad URL text                  | `decodeURIComponent('%')`                                 |
| `AggregateError` | several errors in one         | `Promise.any`                                             |

**"x is not a function" and "Cannot read properties of undefined"** are both `TypeError`s. They're the two errors you'll meet most, and almost always the real question is: _why_ is this value `undefined`?

**Check the type with `instanceof` or `name`,** never by comparing the message. Messages are different in every browser:

```js run
try {
  undefined.power;
} catch (error) {
  console.log(error instanceof TypeError, error.name);
}
```

```output
true TypeError
```

Chrome says "Cannot read properties of undefined (reading 'power')", Firefox and Safari say it in other words.

**Browser APIs throw `DOMException`,** with a `name` that tells you what happened, for example `AbortError` or `QuotaExceededError`:

```js run
const controller = new AbortController();
controller.abort();

try {
  controller.signal.throwIfAborted();
} catch (error) {
  console.log(error.name, error instanceof DOMException);
}
```

```output
AbortError true
```

## Key points

- **`EvalError` exists only for old code.** Modern engines never throw it.
- **You can throw them too:** `throw new TypeError('expected a number')` is good style for wrong arguments.
- **A `SyntaxError` in your file** means nothing of that file runs.
- **Read the type first,** then the message, then the first line of the stack that is yours.

## Remember

- Wrong type → `TypeError`. Unknown name → `ReferenceError`. Bad number → `RangeError`.
- Compare types, not messages.
