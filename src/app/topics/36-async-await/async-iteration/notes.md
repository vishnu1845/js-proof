## Definition

**`for await...of`** loops over values that arrive one after the other over time, like pages of an API or parts of a file.

An **async generator** (`async function*`) makes such values: it can `await` and `yield`.

## Example

```js run
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function* countdown(from) {
  for (let n = from; n > 0; n--) {
    await wait(5);
    yield n;
  }
}

for await (const n of countdown(3)) {
  console.log(n);
}
console.log('Go!');
```

```output
3
2
1
Go!
```

## How it works

A normal iterator gives `{ value, done }` at once. An async iterator gives a **[[promise|promise]]** of it. `for await` waits for each one before the next round.

**The best real example: paging.** The caller sees one simple list and doesn't know about pages:

```js run
const pages = {
  1: { items: ['Naruto', 'Sakura'], next: 2 },
  2: { items: ['Kakashi'], next: null },
};
const fetchPage = async (n) => {
  console.log('loading page', n);
  return pages[n];
};

async function* allHeroes() {
  let page = 1;
  while (page) {
    const { items, next } = await fetchPage(page);
    yield* items;
    page = next;
  }
}

for await (const hero of allHeroes()) {
  console.log(hero);
  if (hero === 'Sakura') break; // page 2 is never loaded
}
```

```output
loading page 1
Naruto
Sakura
```

It's lazy: a page is loaded only when the loop needs it.

**Streams work the same way.** The body of a `fetch` can be read part by part:

```js
const response = await fetch('/big-file.txt');
for await (const chunk of response.body) {
  console.log('got', chunk.length, 'bytes');
}
```

**It also accepts an array of promises,** and gives the values in list order. But for that, `Promise.all` is better: it handles errors of all promises from the start.

## Key points

- **Only inside async functions or modules,** like `await`.
- **One by one:** `for await` never runs the steps in parallel.
- **`break` and `return` end the generator** and run its `finally`, so it can clean up.
- **Under the hood:** `Symbol.asyncIterator`. You rarely write it yourself.
- **Reading streams with `for await`** in browsers is newer than the loop itself: check [[baseline|Baseline]].

## Remember

- `async function*` + `yield` makes values over time, `for await` reads them.
- Paging is the example to give in an interview.
