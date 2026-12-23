## Definition

**`Array.fromAsync`** collects the values of an async iterable into an array and gives you a [[promise|promise]] of it.

It came with ES2026. It's `Array.from` for values that arrive over time.

## Example

```js run
async function* pages() {
  yield 'page 1';
  yield 'page 2';
}

const all = await Array.fromAsync(pages());
console.log(all);
```

```output
['page 1', 'page 2']
```

## How it works

Before, you needed a loop:

```js run
async function* pages() {
  yield 'page 1';
  yield 'page 2';
}

const all = [];
for await (const page of pages()) all.push(page);
console.log(all);
```

```output
['page 1', 'page 2']
```

**A second argument changes each value,** like in `Array.from`. The function may be async:

```js run
const lengths = await Array.fromAsync(['Goku', 'Gohan'], async (name) => name.length);
console.log(lengths);
```

```output
[4, 5]
```

**It's not `Promise.all`.** `Array.fromAsync` goes one by one and waits for each value before it asks for the next one:

```js run
const start = async (n) => {
  console.log('start', n);
  await null;
  console.log('end', n);
  return n;
};
function* jobs() {
  yield start(1);
  yield start(2);
}

await Array.fromAsync(jobs()); // 2 starts after 1 has ended
console.log('---');
await Promise.all(jobs()); // both start first
```

```output
start 1
end 1
start 2
end 2
---
start 1
start 2
end 1
end 2
```

## Key points

- **For async generators, streams and paging.** For a list of promises, use `Promise.all`.
- **It needs an end.** An endless generator never gives you the array.
- **Everything is in memory at the end.** For big data, stay with `for await`.
- **Support:** in all major browsers since 2024, in the standard since ES2026.

## Remember

- Async iterable → array: `await Array.fromAsync(source)`.
- One by one, not in parallel.
