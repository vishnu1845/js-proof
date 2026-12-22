## Definition

**`arr.at(index)`** (ES2022) reads the item at `index`, where a **negative index counts from the end**: `at(-1)` is the last item, `at(-2)` the one before. It returns `undefined` when the index is out of range. Strings and typed arrays have `at` too. Bracket access doesn't do this: `arr[-1]` looks for a property literally named `"-1"`.

## Example

```js run
const villains = ['Raditz', 'Nappa', 'Frieza', 'Cell', 'Buu'];

console.log(villains.at(0), villains.at(-1), villains.at(-2));
console.log(villains[villains.length - 1], villains[-1]); // the old way, and the trap
console.log(villains.at(10), villains.at(-10)); // out of range
console.log('Kamehameha'.at(-1));
```

```output
Raditz Buu Cell
Buu undefined
undefined undefined
a
```

## How it works

`at(i)` converts `i` to an integer (dropping decimals), adds `length` if it's negative, and returns that index. So `at(-1)` is `arr[arr.length - 1]` without repeating the array's name, which is especially nice when the array comes from an expression: `getScores().at(-1)` instead of storing it first.

**Why not `arr[-1]`?** Brackets convert the key to a string and look up that property. Arrays don't treat `"-1"` as an index, so it's `undefined` (and `arr[-1] = x` creates a strange non-index property). Topic 22 showed how a [[proxy|Proxy]] could add negative indexes; `at` is the built-in, read-only answer.

**Its immutable partner: `with(index, value)`** (ES2023) returns a copy with one item replaced, and it also accepts negative indexes:

```js run
const scores = [10, 20, 30];
const updated = scores.with(-1, 99);

console.log(updated, scores);
try {
  scores.with(5, 1);
} catch (error) {
  console.log(error.name); // with() throws for out-of-range indexes
}
```

```output
[10, 20, 99] [10, 20, 30]
RangeError
```

Note the difference: `at` returns `undefined` when out of range, but `with` throws a `RangeError`, since there's no sensible copy to return.

`at` reads [[sparse-array|holes]] as `undefined`, and `at` can't **set** values; use `arr[arr.length - 1] = x` or `with`.

## Key points

- **`at(-1)`** is the last item; negative indexes count from the end.
- **Out of range → `undefined`** (no error).
- **`arr[-1]` is not an index:** it's a property named `"-1"`.
- **Works on strings and typed arrays** too.
- **`with(i, v)`** (ES2023): immutable replace, negative indexes, `RangeError` out of range.

## Remember

- Last item: `arr.at(-1)`.
- Read with `at`, replace immutably with `with`.
