## Definition

**`for...in`** loops over the **keys** (property names, as strings) of an object, including inherited enumerable ones. **`for...of`** (ES2015) loops over the **values** of an **iterable**: arrays, strings, `Map`, `Set`, `arguments`, NodeLists and more. Plain objects aren't iterable, so `for...of` on them throws; use `Object.keys`, `Object.values` or `Object.entries` instead.

## Example

```js run
const team = ['Naruto', 'Sasuke', 'Sakura'];

for (const index in team) {
  console.log('in:', index, typeof index); // keys, as strings
}
for (const name of team) {
  console.log('of:', name); // values
}
```

```output
in: 0 string
in: 1 string
in: 2 string
of: Naruto
of: Sasuke
of: Sakura
```

## How it works

**`for...in` is for objects**, and even there it has traps:

- it also visits **inherited** enumerable keys (Topic 20), so libraries that add to prototypes leak into your loop;
- keys are always **strings**, even array indexes;
- order: integer-like keys ascending first, then other string keys in insertion order.

On arrays it also visits any extra properties someone added, which is why **`for...in` on arrays is a bug waiting to happen**.

**`for...of` is for values** of anything iterable, works with `break`/`continue`, and reads naturally. For the index too, use `entries()`:

```js run
for (const [i, name] of ['Kakashi', 'Guy'].entries()) {
  console.log(i, name);
}

const ninja = { name: 'Shikamaru', iq: 200 };
for (const [key, value] of Object.entries(ninja)) {
  console.log(key, '=', value); // the modern way to loop over an object
}

for (const letter of 'Ino') {
  console.log(letter);
}
```

```output
0 Kakashi
1 Guy
name = Shikamaru
iq = 200
I
n
o
```

`Object.keys`, `Object.values` and `Object.entries` (ES2017) only include **own** enumerable string keys, so combining them with `for...of` avoids both `for...in` traps.

## Key points

- **`for...in` → keys (strings), own and inherited.** Use it only on plain objects, if at all.
- **`for...of` → values of iterables:** arrays, strings, `Map`, `Set`…
- **Plain objects aren't iterable:** `for...of` on them throws a `TypeError`.
- **Loop over objects with `Object.entries` + `for...of`.**
- **Need the index?** `array.entries()`.
- **Never use `for...in` on arrays.**

## Remember

- `in` gives keys, `of` gives values.
- Arrays and strings: `for...of`. Objects: `for (const [k, v] of Object.entries(obj))`.
