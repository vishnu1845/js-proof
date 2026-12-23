## Definition

**Chaining** means calling the next method directly on the result of the one before: `list.filter(…).map(…)`.

It works because `filter`, `map` and others return a new array. Read it from top to bottom, like steps in a recipe.

## Example

```js run
const orders = [
  { user: 'Tanjiro', total: 500, paid: true },
  { user: 'Zenitsu', total: 900, paid: false },
  { user: 'Nezuko', total: 1200, paid: true },
];

const topPaid = orders
  .filter((order) => order.paid)
  .toSorted((a, b) => b.total - a.total)
  .map((order) => `${order.user}: ₹${order.total}`);

console.log(topPaid);
```

```output
['Nezuko: ₹1200', 'Tanjiro: ₹500']
```

## How it works

**Choose the method by what you want back:**

| I want…            | Method                | Returns              |
| ------------------ | --------------------- | -------------------- |
| every item changed | `map`                 | array, same length   |
| only some items    | `filter`              | array, maybe shorter |
| one item           | `find`                | item or `undefined`  |
| yes or no          | `some`, `every`       | boolean              |
| one value from all | `reduce`              | anything             |
| groups             | `Object.groupBy`      | object               |
| another order      | `toSorted`            | array                |
| just do something  | `for...of`, `forEach` | nothing              |

**Every step finishes before the next one starts.** `filter` goes through the whole list first, then `map` begins:

```js run
const result = [1, 2, 3]
  .filter((n) => {
    console.log('filter', n);
    return n > 1;
  })
  .map((n) => {
    console.log('map', n);
    return n * 10;
  });

console.log(result);
```

```output
filter 1
filter 2
filter 3
map 2
map 3
[20, 30]
```

So put `filter` before `map` and `toSorted`: the later steps then have less to do.

**A chain breaks when a step doesn't return an array.** `forEach` gives `undefined`, `push` gives the new length, `find` may give `undefined`:

```js run
const list = [3, 1];

console.log(list.concat(2).toSorted());
console.log(list.push(9)); // a number, not the array
console.log(list.find((n) => n > 100)?.toFixed(1));
```

```output
[1, 2, 3]
3
undefined
```

**One loop is sometimes clearer.** When a chain needs four steps and a comment, a `for...of` is easier to read. Speed matters only for very long lists.

## Key points

- **Filter first,** then sort or map.
- **One step per line** makes a chain easy to read and to debug.
- **Each step makes a new array.** That's fine for normal lists.
- **`sort` and `reverse` inside a chain** are safe right after `filter` or `map`, because they change the new array and not yours. `toSorted` is safe everywhere.
- **Iterator helpers** (`list.values().filter(…).take(5)`, ES2025) work item by item, without the arrays in between (Topic 26).

## Remember

- Ask "what do I want back?" and pick the method.
- Filter first, one step per line.
