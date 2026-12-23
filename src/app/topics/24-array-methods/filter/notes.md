## Definition

**`filter`** returns a new array with only the items that pass a test.

The test is a function. If it returns a [[truthy|truthy]] value, the item stays. The original array stays the same.

## Example

```js run
const products = [
  { name: 'Kunai', price: 200, inStock: true },
  { name: 'Katana', price: 4500, inStock: false },
  { name: 'Scroll', price: 80, inStock: true },
];

const available = products.filter((p) => p.inStock);
const cheap = products.filter((p) => p.price < 100);

console.log(available.map((p) => p.name));
console.log(cheap.length, products.length);
console.log(products.filter((p) => p.price > 9999));
```

```output
['Kunai', 'Scroll']
1 3
[]
```

## How it works

A function that answers yes or no is called a predicate. `filter` calls it for each item and keeps the ones with a truthy answer. No match gives an empty array, never `undefined`.

**Remove an item by id** without changing the original. This is the usual "delete" in frontend state:

```js run
const todos = [
  { id: 1, text: 'Train' },
  { id: 2, text: 'Eat ramen' },
];
const left = todos.filter((todo) => todo.id !== 1);

console.log(left);
console.log(todos.length);
```

```output
[{id: 2, text: 'Eat ramen'}]
2
```

**`filter(Boolean)`** removes every [[falsy|falsy]] value. That's handy for `null` and `''`, but it also removes `0`:

```js run
const answers = ['yes', '', null, 'no', undefined];
console.log(answers.filter(Boolean));

const scores = [10, 0, null, 7];
console.log(scores.filter(Boolean)); // the real score 0 is gone
console.log(scores.filter((s) => s !== null));
```

```output
['yes', 'no']
[10, 7]
[10, 0, 7]
```

**Remove duplicates** by keeping only the first place where a value appears. `Set` is shorter and faster (Topic 25), but interviewers like to see this one:

```js run
const tags = ['js', 'css', 'js', 'html', 'css'];

console.log(tags.filter((tag, i) => tags.indexOf(tag) === i));
console.log([...new Set(tags)]);
```

```output
['js', 'css', 'html']
['js', 'css', 'html']
```

## Key points

- **0 to n items:** the result can be shorter or empty, never longer.
- **It selects, it doesn't change:** the items are the same objects as before.
- **Want one item?** Use `find`: it stops at the first match. `filter(…)[0]` checks everything.
- **`filter(Boolean)` also drops `0`** and `''`.
- **A [[callback|callback]] with `{ }` and no `return`** keeps nothing.

## Remember

- `filter` keeps the items where the test says yes.
- Delete by id: `list.filter((item) => item.id !== id)`.
