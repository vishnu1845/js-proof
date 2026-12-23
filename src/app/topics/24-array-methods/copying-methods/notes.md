## Definition

**`toSorted`**, **`toReversed`**, **`toSpliced`** and **`with`** do the same as the old methods, but return a new array and leave the original alone.

They came with ES2023. They are the safe choice when other code uses the same array, for example state in Angular or React.

## Example

```js run
const ranks = [3, 1, 2];

console.log(ranks.toSorted((a, b) => a - b));
console.log(ranks.toReversed());
console.log(ranks.toSpliced(1, 1)); // without index 1
console.log(ranks.with(0, 99)); // index 0 replaced
console.log(ranks); // still the same
```

```output
[1, 2, 3]
[2, 1, 3]
[3, 2]
[99, 1, 2]
[3, 1, 2]
```

## How it works

| Changes the array | Makes a new one      | Before ES2023             |
| ----------------- | -------------------- | ------------------------- |
| `sort(fn)`        | `toSorted(fn)`       | `[...list].sort(fn)`      |
| `reverse()`       | `toReversed()`       | `[...list].reverse()`     |
| `splice(i, n, x)` | `toSpliced(i, n, x)` | two `slice` calls         |
| `list[i] = x`     | `with(i, x)`         | `map` with an index check |

**`toSpliced` returns the new array,** not the removed items. That's the one difference to `splice`:

```js run
const list = ['a', 'b', 'c'];

console.log(list.toSpliced(0, 1), list);
console.log(list.splice(0, 1), list);
```

```output
['b', 'c'] ['a', 'b', 'c']
['a'] ['b', 'c']
```

**`with` accepts negative indexes and checks the range.** `list[10] = x` silently makes [[sparse-array|holes]]; `with` throws:

```js run
const crew = ['Luffy', 'Zoro', 'Nami'];

console.log(crew.with(-1, 'Robin'));
try {
  crew.with(10, 'Brook');
} catch (error) {
  console.log(error.name);
}
```

```output
['Luffy', 'Zoro', 'Robin']
RangeError
```

**The copy is shallow.** The array is new, but the objects inside are shared:

```js run
const heroes = [{ name: 'Goku' }, { name: 'Vegeta' }];
const copy = heroes.toReversed();

copy[0].name = 'Prince Vegeta';
console.log(heroes[1].name);
```

```output
Prince Vegeta
```

**Why frameworks care:** signals and React state compare with `Object.is`. After `sort()` it is still the same array, so nothing seems to have changed and the page may not update.

## Key points

- **"to…" means "to a new array".** `with` is the only one without that prefix.
- **`push`, `pop`, `shift` and `unshift` have no "to" version:** use spread and `slice`.
- **Chain them:** `list.toSorted(fn).with(0, x)` never touches `list`.
- **Shallow:** copy the objects too if you want to change them.
- **Holes become `undefined`** in the new array.

## Remember

- `sort` → `toSorted`, `reverse` → `toReversed`, `splice` → `toSpliced`, `list[i] = x` → `with`.
- Use them for state and for arrays you didn't create yourself.
