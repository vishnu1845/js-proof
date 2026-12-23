## Definition

A **`Set`** is a collection of unique values: adding the same value twice changes nothing.

It keeps the order in which you added the values. Checking if a value is inside (`has`) stays fast, also when the set is big.

## Example

```js run
const tags = new Set(['js', 'css', 'js']);

tags.add('html').add('css'); // css is already there

console.log(tags.size);
console.log(tags.has('js'), tags.has('php'));
console.log([...tags]);
```

```output
3
true false
['js', 'css', 'html']
```

## How it works

The methods are `add`, `has`, `delete` and `clear`, plus `size`. There are no indexes: `set[0]` is `undefined`. To get an array, spread it.

**Remove duplicates in one line.** This is the most common use, and a very common interview question:

```js run
const ids = [3, 1, 3, 2, 1];
console.log([...new Set(ids)]);

const word = 'naruto uzumaki';
console.log(new Set(word.replace(' ', '')).size, 'different letters');
```

```output
[3, 1, 2]
10 different letters
```

**Objects are compared [[reference|by reference]].** Two objects that look the same are two different values:

```js run
const set = new Set([{ id: 1 }, { id: 1 }]);
console.log(set.size);

const list = [
  { id: 1, name: 'Luffy' },
  { id: 2, name: 'Zoro' },
  { id: 1, name: 'Luffy again' },
];
const unique = [...new Map(list.map((item) => [item.id, item])).values()];
console.log(unique.map((item) => item.name)); // the last one with each id wins
```

```output
2
['Luffy again', 'Zoro']
```

**`has` is faster than `includes` for big lists.** An array checks item by item. A `Set` finds the value almost directly:

```js run
const blocked = new Set(['itachi', 'pain']);
const users = ['naruto', 'pain', 'hinata'];

console.log(users.filter((user) => !blocked.has(user)));
```

```output
['naruto', 'hinata']
```

With 3 items it doesn't matter. With thousands of items inside a loop it does: O(1) for each check, not O(n).

## Key points

- **Unique by [[same-value-zero|SameValueZero]]:** `NaN` is stored once, and `1` and `'1'` are different.
- **Order:** as added. Adding an existing value again doesn't move it to the end.
- **`add` returns the set,** so you can chain it. `delete` returns `true` or `false`.
- **No `map` or `filter`:** spread it into an array first.
- **A string becomes letters:** `new Set('js')` has two values. For one word write `new Set(['js'])`.

## Remember

- `[...new Set(list)]` removes duplicates of simple values.
- Many "is it in there?" checks → `Set`, not `includes`.
