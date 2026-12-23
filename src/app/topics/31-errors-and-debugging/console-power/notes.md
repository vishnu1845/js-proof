## Definition

The **`console`** can do more than `log`: tables, groups, timing, counting and checks.

They make debugging faster, because you see structure and not a wall of text.

## Example

```js run
const heroes = [
  { name: 'Goku', power: 9001 },
  { name: 'Krillin', power: 1770 },
];

console.table(heroes);
```

```output
(index) │ name      │ power
────────┼───────────┼──────
0       │ 'Goku'    │ 9001
1       │ 'Krillin' │ 1770
```

## How it works

**`console.group`** puts lines that belong together under one title:

```js run
console.group('Order 42');
console.log('ramen');
console.log('dango');
console.groupEnd();
console.log('next order');
```

```output
Order 42
  ramen
  dango
next order
```

**`console.assert`** prints only when something is wrong, **`console.count`** counts for you:

```js run
const cart = [100, -5];

for (const price of cart) {
  console.count('checked');
  console.assert(price > 0, 'bad price:', price);
}
```

```output
checked: 1
checked: 2
Assertion failed: bad price: -5
```

**`console.time`** measures how long something takes. The number is different every time:

```js
console.time('sort');
bigList.sort();
console.timeEnd('sort'); // sort: 12.4 ms
```

| Method                                | Use it for                             |
| ------------------------------------- | -------------------------------------- |
| `console.table(list)`                 | lists of objects                       |
| `console.group(title)` / `groupEnd()` | lines that belong together             |
| `console.error`, `console.warn`       | problems: red and yellow, with a stack |
| `console.dir(element)`                | a DOM element as an object             |
| `console.trace()`                     | "who called me?"                       |
| `console.time` / `timeEnd`            | quick measurements                     |

**A trap: objects are live.** In DevTools you see the object as it is when you _open_ it, not as it was when you logged it. If the value changes later, log a copy:

```js
console.log(structuredClone(state));
```

**A small trick:** put braces around variables, and you get their names for free:

```js run
const user = 'Nami';
const score = 42;

console.log({ user, score });
```

```output
{user: 'Nami', score: 42}
```

## Key points

- **Remove logs before you commit,** or let a lint rule find them.
- **`console.log` can slow down** a loop that runs thousands of times.
- **Never log passwords or tokens.**
- **A breakpoint is often better** than ten logs (next lesson).

## Remember

- Lists → `table`, related lines → `group`, conditions → `assert`.
- `console.log({ name })` shows the name and the value.
