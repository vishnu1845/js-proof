## Definition

**`reduce`** goes through an array and combines all items into one value.

It carries a result, the **accumulator**, from item to item. What your function returns becomes the accumulator for the next item. The final one is the answer: a number, an object, an array, anything.

## Example

```js run
const cart = [
  { name: 'Ramen', price: 120, qty: 2 },
  { name: 'Dango', price: 40, qty: 3 },
];

const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

console.log(total);
```

```output
360
```

## How it works

`reduce(fn, start)` calls `fn(accumulator, item, index, array)`. Watch the accumulator grow:

```js run
const sum = [5, 10, 20].reduce((acc, n) => {
  console.log(`acc ${acc}, item ${n}`);
  return acc + n;
}, 0);

console.log(sum);
```

```output
acc 0, item 5
acc 5, item 10
acc 15, item 20
35
```

**Always pass a start value.** Without one, the first item becomes the accumulator and the loop begins at the second item. That breaks with objects, and an empty array throws:

```js run
const items = [{ price: 10 }, { price: 20 }];

console.log(items.reduce((sum, item) => sum + item.price)); // starts with an object
console.log(items.reduce((sum, item) => sum + item.price, 0));
console.log([].reduce((a, b) => a + b, 0));

try {
  [].reduce((a, b) => a + b);
} catch (error) {
  console.log(error.name);
}
```

```output
[object Object]20
30
0
TypeError
```

**Build an object from a list,** for example to count things:

```js run
const votes = ['Zoro', 'Nami', 'Zoro', 'Luffy', 'Zoro'];

const count = votes.reduce((acc, name) => {
  acc[name] = (acc[name] ?? 0) + 1;
  return acc; // forget this and the next round gets undefined
}, {});

console.log(count);
```

```output
{Zoro: 3, Nami: 1, Luffy: 1}
```

Changing `acc` is fine here, because we made that object ourselves in the same call. Writing `{ ...acc, [name]: 1 }` in every round copies the whole object each time and gets slow with long lists.

**`reduceRight`** does the same from the last item to the first. It's rare; `compose` is the classic use (Topic 14).

## Key points

- **Return the accumulator in every round.** This is the most common `reduce` bug.
- **Always give a start value.** It also tells the reader what type comes out.
- **Empty array without a start value:** `TypeError`.
- **Don't force it.** If `map`, `filter`, `Object.groupBy` or a simple `for...of` is easier to read, use that.
- **Adding decimals?** Rounding errors pile up. See Topic 7.

## Remember

- `reduce`: many values in, one value out.
- Return the accumulator, and pass a start value.
