## Definition

**`forEach`** calls a function once for every item and returns nothing.

Use it to **do** something with each item, like logging or updating the page. You can't stop it early: `break` is a syntax error, and `return` only ends the current call.

## Example

```js run
const crew = ['Luffy', 'Zoro', 'Nami'];

const result = crew.forEach((name, index) => {
  console.log(index + 1, name);
});

console.log(result);
```

```output
1 Luffy
2 Zoro
3 Nami
undefined
```

## How it works

The [[callback|callback]] gets three values: the item, its index, and the array itself. Most of the time you need only the first one or two.

**`return` is not `break`.** It ends the callback for this item, and `forEach` goes on with the next one. So it works like `continue`:

```js run
const levels = [3, 9, 5];

levels.forEach((level) => {
  if (level > 8) return; // skips only this item
  console.log('training', level);
});

for (const level of levels) {
  if (level > 8) break; // stops the whole loop
  console.log('loop', level);
}
```

```output
training 3
training 5
loop 3
```

Need to stop early? Use `for...of` with `break`, or a method that stops by itself: `find`, `some` or `every`.

**It doesn't wait for `await`.** `forEach` ignores what the callback returns, also a [[promise|promise]]. Use `for...of` with `await` for one after the other:

```js run
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

[1, 2].forEach(async (n) => {
  await wait(5);
  console.log('saved', n);
});
console.log('done?'); // runs before anything is saved

await wait(30);
for (const n of [3, 4]) {
  await wait(5);
  console.log('saved', n);
}
console.log('really done');
```

```output
done?
saved 1
saved 2
saved 3
saved 4
really done
```

`forEach` also skips [[sparse-array|holes]], like most of the older array methods.

## Key points

- **Returns `undefined`:** you can't chain after it, and `const x = list.forEach(…)` is always a bug.
- **Can't stop early:** only a thrown error ends it. Don't throw just for that.
- **`return` means "next item"**, not "stop" and not "give this back".
- **Doesn't wait for async callbacks.**
- **Building a new array with `push` inside `forEach`?** That's a job for `map` or `filter`.

## Remember

- `forEach` is for [[side-effect|side effects]] and returns `undefined`.
- To stop early, use `for...of`, `find` or `some`.
