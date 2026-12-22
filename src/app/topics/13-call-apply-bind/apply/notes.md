## Definition

`fn.apply(thisArg, argsArray)` works exactly like `call`, but takes the arguments as **one array** (or [[array-like|array-like]] object). It was the only way to pass an array as separate arguments until **spread** (`fn(...array)`, ES2015) arrived. Today it's mainly used to **forward** all arguments while keeping `this`.

## Example

```js run
function describe(rank, village) {
  return `${this.name}: ${rank} of the ${village}`;
}

const itachi = { name: 'Itachi' };
const details = ['ANBU', 'Leaf'];

console.log(describe.apply(itachi, details));
console.log(describe.call(itachi, ...details)); // the same with spread

const scores = [72, 95, 88];
console.log(Math.max.apply(null, scores), Math.max(...scores)); // old way, new way
```

```output
Itachi: ANBU of the Leaf
Itachi: ANBU of the Leaf
95 95
```

## How it works

A memory trick: **a**pply takes an **a**rray, **c**all takes **c**ommas.

**Spread replaced most uses.** `Math.max.apply(null, scores)` is now `Math.max(...scores)`, and `call` + spread does everything `apply` does. Where `apply` (or `Reflect.apply(fn, thisArg, args)`, ES2015) still shows up is **forwarding** inside wrappers, passing on whatever `this` and arguments the wrapper got:

```js run
function logged(fn) {
  return function (...args) {
    console.log('calling', fn.name, 'with', args);
    return fn.apply(this, args); // keep the caller's this and arguments
  };
}

const ninja = {
  name: 'Shino',
  summon(count) {
    return `${this.name} summons ${count} bugs`;
  },
};
ninja.summon = logged(ninja.summon);
console.log(ninja.summon(1000));
```

```output
calling summon with [1000]
Shino summons 1000 bugs
```

Details:

- The second argument must be an **array-like object** (or `null`/`undefined` for none). A string or number throws a `TypeError`.
- `Math.max.apply(null, [])` is `-Infinity`, the same as `Math.max()`.
- **Huge arrays** (hundreds of thousands of items) can exceed the engine's argument limit, with `apply` **and** with spread. For those, loop or `reduce` instead.

## Key points

- **`fn.apply(thisArg, array)`** = `fn.call(thisArg, ...array)`.
- **Spread replaced** `apply` for "array into arguments".
- **Still useful for forwarding** `this` and arguments in wrappers (or `Reflect.apply`).
- **The args must be array-like;** a string or number throws.
- **Very large arrays can overflow** the argument limit.

## Remember

- apply = array, call = commas.
- New code: `fn(...array)` or `fn.call(obj, ...array)`.
