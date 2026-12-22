## Definition

When an operator gets an object but needs a simple value, JavaScript converts it **to a [[primitive|primitive]]**.

It looks for `[Symbol.toPrimitive]` first, then tries `valueOf()` and `toString()`. The order depends on whether it needs a number or text.

## Example

An object that prints as a name but counts as a number:

```js run
const goku = {
  name: 'Goku',
  power: 9000,
  toString() {
    return this.name;
  },
  valueOf() {
    return this.power;
  },
};

console.log(`${goku}`); // hint 'string': toString first
console.log(goku * 2); // hint 'number': valueOf first
console.log(goku + 1); // hint 'default': like 'number' for plain objects
```

```output
Goku
18000
9001
```

## How it works

This step is called **ToPrimitive**. What the operator needs is the **hint**: `'string'` (the object is needed as text), `'number'` (needed for maths) or `'default'` (`+` and `==`, which could go either way).

Without `Symbol.toPrimitive`, the rules are:

- Hint **`'string'`** (template literals, `String(obj)`, property keys): try `toString()`, then `valueOf()`.
- Hint **`'number'`** (`*`, `-`, `<`, `Number(obj)`): try `valueOf()`, then `toString()`.
- Hint **`'default'`** (`+`, `==`): same as `'number'`, except for `Date`, which uses `'string'`.

The first method that returns a primitive wins. Plain objects have `valueOf()` returning the object itself (not a primitive), so in practice they fall through to `toString()`, which gives `'[object Object]'`. Arrays' `toString()` joins the items. That's why `[1, 2] + [3]` is `'1,23'`.

`Symbol.toPrimitive` replaces all of that with one method that receives the hint:

```js run
const vegeta = {
  [Symbol.toPrimitive](hint) {
    if (hint === 'number') return 8999;
    if (hint === 'string') return 'Vegeta';
    return 'Prince Vegeta'; // 'default'
  },
};

console.log(+vegeta);
console.log(`${vegeta}`);
console.log(vegeta + '!');
```

```output
8999
Vegeta
Prince Vegeta!
```

Dates are the built-in example: `+new Date()` gives a timestamp, while `` `${new Date()}` `` and `date + ''` give readable text.

## Key points

- **ToPrimitive runs** whenever an object meets an operator that needs a primitive.
- **Three hints:** `'string'`, `'number'`, `'default'`.
- **Order without `Symbol.toPrimitive`:** string hint → `toString` then `valueOf`; number/default → `valueOf` then `toString`.
- **Plain objects** end up as `'[object Object]'`; arrays as their items joined with commas.
- **`Symbol.toPrimitive(hint)`** takes full control; it must return a primitive or a `TypeError` is thrown.
- **Use it sparingly:** a clear `toString()` for logging is great; clever maths on objects confuses readers.

## Remember

- Objects become primitives through `Symbol.toPrimitive`, or else `valueOf` / `toString`, guided by the hint.
- Text wants `toString` first; maths wants `valueOf` first.
