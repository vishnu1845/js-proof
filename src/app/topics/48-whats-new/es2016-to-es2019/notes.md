## Definition

These years brought the things you use every day: **`async`/`await`** (ES2017), **[[spread-syntax|object spread]]** (ES2018), `includes`, `Object.entries` and `flat`.

## Example

```js run
const prices = { ramen: 120, dango: 40, tea: 20 };

const cheap = Object.fromEntries(
  Object.entries(prices).filter(([, price]) => price < 100), // ES2017 + ES2019
);
console.log(cheap);
console.log({ ...cheap, water: 0 }); // ES2018
```

```output
{dango: 40, tea: 20}
{dango: 40, tea: 20, water: 0}
```

## How it works

| Year       | New                                                                                                       |
| ---------- | --------------------------------------------------------------------------------------------------------- |
| **ES2016** | `array.includes(x)`, `2 ** 10`                                                                            |
| **ES2017** | `async` / `await`, `Object.values`, `Object.entries`, `padStart`, `padEnd`, trailing comma in calls       |
| **ES2018** | `{ ...object }`, `for await...of`, `promise.finally`, regex: named groups, lookbehind, `s` flag           |
| **ES2019** | `flat`, `flatMap`, `Object.fromEntries`, `trimStart`, `trimEnd`, `catch` without `(error)`, stable `sort` |

```js run
console.log([1, 2, NaN].includes(NaN), [1, 2, NaN].indexOf(NaN));
console.log('7'.padStart(3, '0'));
console.log(
  [
    [1, 2],
    [3, [4]],
  ].flat(),
);
console.log([1, 2, 3].flatMap((n) => (n % 2 ? [n, n * 10] : [])));

const { groups } = /(?<year>\d{4})/.exec('Year 2018');
console.log(groups.year);
```

```output
true -1
007
[1, 2, 3, [4]]
[1, 10, 3, 30]
2018
```

**`async`/`await` was the biggest change.** It doesn't do anything that [[promise|promises]] can't do, but the code reads from top to bottom, and `try`/`catch` works again.

**Small but useful:** if you don't need the error, leave it out:

```js run
function isJson(text) {
  try {
    JSON.parse(text);
    return true;
  } catch {
    return false;
  }
}
console.log(isJson('{}'), isJson('{'));
```

```output
true false
```

## Key points

- **`includes` finds `NaN`,** `indexOf` doesn't.
- **`Object.entries` + `Object.fromEntries`** let you use array methods on objects.
- **Stable sort:** equal items keep their order. Before 2019 that wasn't guaranteed.

## Remember

- 2016 `includes`, 2017 `async`, 2018 object spread, 2019 `flat`.
