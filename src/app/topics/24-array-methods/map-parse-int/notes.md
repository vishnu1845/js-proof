## Definition

`['1', '2', '3'].map(parseInt)` gives `[1, NaN, NaN]`, because **`map`** passes the index as a second value and **`parseInt`** uses it as the number base.

The fix is to pass only the text: `map(Number)` or `map((s) => parseInt(s, 10))`.

## Example

```js run
console.log(['1', '2', '3'].map(parseInt));
console.log(['1', '2', '3'].map(Number));
console.log(['1', '2', '3'].map((s) => parseInt(s, 10)));
```

```output
[1, NaN, NaN]
[1, 2, 3]
[1, 2, 3]
```

## How it works

`map` always calls your function with three values: item, index, array. `parseInt(text, base)` takes two. So these calls really happen:

```js run
console.log(parseInt('1', 0)); // base 0 means "decide yourself": 10
console.log(parseInt('2', 1)); // base 1 doesn't exist
console.log(parseInt('3', 2)); // base 2 has only the digits 0 and 1
```

```output
1
NaN
NaN
```

You can see the hidden values with a function that shows what it gets:

```js run
const show = (...args) => args.length;
console.log(['a', 'b'].map(show)); // three values each time

const pair = (text, base) => `${text} in base ${base}`;
console.log(['1', '2', '3'].map(pair));
```

```output
[3, 3]
['1 in base 0', '2 in base 1', '3 in base 2']
```

`Number` is safe, because it uses only its first argument.

**The same trap with other functions:** it can happen with every function that has an optional second parameter. When you pass a function by name, check what else it accepts:

```js run
const addTax = (price, rate = 0.5) => price + price * rate;

console.log([100, 100, 100].map(addTax)); // the index becomes the rate
console.log([100, 100, 100].map((price) => addTax(price)));
```

```output
[100, 200, 300]
[150, 150, 150]
```

## Key points

- **Say it in the interview:** "`map` passes the index as the second argument, and `parseInt` reads it as the base."
- **`map(Number)`** for clean numbers. It gives `NaN` for `'12px'` and `0` for `''`.
- **`parseInt(s, 10)`** when there may be text after the number.
- **Passing a function by name is fine** when it takes one argument.
- **Not sure? Write the arrow:** `(x) => fn(x)`.

## Remember

- `map` calls `fn(item, index, array)`, never only `fn(item)`.
- `parseInt`'s second argument is the number base.
