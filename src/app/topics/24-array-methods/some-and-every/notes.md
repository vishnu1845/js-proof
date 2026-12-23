## Definition

**`some`** checks if at least one item passes a test. **`every`** checks if all items pass it.

Both return `true` or `false`, and both stop as soon as the answer is clear.

## Example

```js run
const team = [
  { name: 'Eren', ready: true },
  { name: 'Armin', ready: false },
  { name: 'Mikasa', ready: true },
];

console.log(team.some((m) => m.ready));
console.log(team.every((m) => m.ready));
console.log(team.some((m) => m.name === 'Levi'));
```

```output
true
false
false
```

## How it works

They work like a long `||` and a long `&&`. `some` stops at the first yes, `every` stops at the first no:

```js run
const isEven = (n) => {
  console.log('checking', n);
  return n % 2 === 0;
};

console.log([1, 2, 3, 4].some(isEven));
console.log([2, 3, 4].every(isEven));
```

```output
checking 1
checking 2
true
checking 2
checking 3
false
```

**Empty arrays surprise people.** `every` is `true`, because there is no item that fails. `some` is `false`, because there is no item that passes:

```js run
console.log([].every((n) => n > 100));
console.log([].some((n) => n > 100));

const fields = []; // the form isn't loaded yet
const canSubmit = fields.length > 0 && fields.every((f) => f.valid);
console.log(canSubmit);
```

```output
true
false
false
```

**Compare two lists** by combining them with `includes`:

```js run
const userRoles = ['editor', 'viewer'];

const hasAny = ['admin', 'editor'].some((role) => userRoles.includes(role));
const hasAll = ['admin', 'editor'].every((role) => userRoles.includes(role));

console.log(hasAny, hasAll);
```

```output
true false
```

## Key points

- **They return a boolean,** not the item. Need the item? Use `find`.
- **`[].every(…)` is `true`.** Add a `length` check when an empty list should mean "no".
- **"None" is `!list.some(test)`.**
- **Better than `filter(…).length > 0`:** shorter, and it stops early.
- **`some` is the way to "break" out of a `forEach`:** return `true` to stop.

## Remember

- `some` = at least one; `every` = all.
- On an empty array `some` is `false` and `every` is `true`.
