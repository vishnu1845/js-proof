## Definition

`await` in a **`for...of`** loop runs the steps one after the other. For all at once, use **`map`** with `Promise.all`. In **`forEach`** it doesn't wait at all.

Which one is right depends on one question: must step 2 wait for step 1?

## Example

```js run
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const save = async (name) => {
  await wait(name === 'big' ? 20 : 5);
  console.log('saved', name);
};

for (const file of ['big', 'small']) {
  await save(file); // one after the other
}
console.log('---');
await Promise.all(['big', 'small'].map(save)); // at the same time
```

```output
saved big
saved small
---
saved small
saved big
```

## How it works

**`forEach` ignores the [[promise|promises]].** The code after it runs before anything is done:

```js run
const save = async (name) => {
  await null;
  console.log('saved', name);
};

['a', 'b'].forEach(async (name) => {
  await save(name);
});
console.log('all saved?'); // no!
```

```output
all saved?
saved a
saved b
```

Errors get lost there too: nobody catches a rejection inside `forEach`.

**`map` with an async function gives an array of promises,** not of values. You need `Promise.all`:

```js run
const double = async (n) => n * 2;

const promises = [1, 2, 3].map(double);
console.log(promises[0] instanceof Promise);
console.log(await Promise.all(promises));
```

```output
true
[2, 4, 6]
```

**`filter` with an async function keeps everything,** because a promise is [[truthy|truthy]]. Get the answers first, then filter:

```js run
const isStrong = async (hero) => hero.power > 80;
const heroes = [
  { name: 'Goku', power: 99 },
  { name: 'Yamcha', power: 30 },
];

console.log(heroes.filter(isStrong).length); // wrong: both

const answers = await Promise.all(heroes.map(isStrong));
console.log(heroes.filter((_, i) => answers[i]).map((h) => h.name));
```

```output
2
['Goku']
```

## Which loop?

| I want…                      | Use                            |
| ---------------------------- | ------------------------------ |
| one after the other          | `for...of` + `await`           |
| all at once                  | `Promise.all(list.map(fn))`    |
| a few at a time              | a pool (Topic 35)              |
| to stop at the first success | `for...of` + `await` + `break` |

## Key points

- **`for...of` with `await` is not always bad.** It's right for steps that depend on each other, or to be gentle to a server.
- **Never `await` inside `forEach`.**
- **`reduce` with async** works, but almost nobody can read it. Use a loop.
- **Order of results** with `map` + `Promise.all` is always the order of the list.

## Remember

- One by one: `for...of`. Together: `map` + `Promise.all`. `forEach`: never.
- Async `filter` or `some`: get the answers first.
