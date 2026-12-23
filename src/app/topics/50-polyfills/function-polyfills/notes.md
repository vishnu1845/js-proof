## Definition

**`call`**, **`apply`** and **`bind`** set `this`. The trick for all three [[polyfill|polyfills]] is the same: make the function a **temporary property** of the object and call it with a dot.

Because `obj.f()` sets `this` to `obj`.

## Example

```js run
function myCall(fn, thisArg, ...args) {
  const key = Symbol('fn'); // a key that can't exist already
  thisArg[key] = fn;
  const result = thisArg[key](...args); // the dot rule sets this
  delete thisArg[key];
  return result;
}

function greet(sign) {
  return `I am ${this.name}${sign}`;
}
console.log(myCall(greet, { name: 'Goku' }, '!'));
```

```output
I am Goku!
```

## How it works

|                      | Arguments                      | When does it run?             |
| -------------------- | ------------------------------ | ----------------------------- |
| `call(obj, a, b)`    | one by one                     | now                           |
| `apply(obj, [a, b])` | as an array                    | now                           |
| `bind(obj, a)`       | one by one, can be only a part | later: you get a new function |

**`bind` in one line,** if you may use `apply`:

```js run
const myBind =
  (fn, thisArg, ...first) =>
  (...rest) =>
    fn.apply(thisArg, [...first, ...rest]);

function price(currency, amount) {
  return `${this.shop}: ${currency}${amount}`;
}

const inRupees = myBind(price, { shop: 'Ichiraku' }, '₹');
console.log(inRupees(120));
```

```output
Ichiraku: ₹120
```

**Edge cases that interviewers ask about:**

- **`thisArg` is `null` or a simple value:** `Object(5)` makes an object. Frozen objects can't get a new property: then use `Object.create(thisArg)`.
- **The function throws:** the temporary property must still go away. So use `finally`.
- **`new` with a [[bound-function|bound function]]** ignores the bound `this` (see the exercise in Topic 13).

## Key points

- **Why a `Symbol`?** A normal name like `fn` could overwrite something.
- **Spread replaced `apply`** almost everywhere: `Math.max(...list)`.
- **Practice more:** `call` and the full `bind` are exercises in Topic 13.

## Remember

- `call`: comma, `apply`: array, `bind`: later.
- The trick: put it on the object, call it with a dot.
