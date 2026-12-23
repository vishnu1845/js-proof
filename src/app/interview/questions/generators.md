## Remember

An **iterator** has a `next()` that returns `{ value, done }`. A **generator** is a function that can pause with `yield` and resume later.

## Answer

A generator is written with `function*`, and `yield` gives out a value and stops there until someone asks for the next one. It returns an iterator, so it works with `for...of` and spread. It is good for values that are made only when needed, even endless ones.

## Add this

- An iterator is an object with `next()`, which returns `{ value, done }`. Something is iterable when `[Symbol.iterator]()` returns one.
- `async function*` with `for await` is great for reading an API page by page.

## Proof

```js run
function* ids() {
  let id = 1;
  while (true) yield id++;
}

const next = ids();
console.log(next.next(), next.next().value);
console.log([...ids().take(3)]);

function* team() {
  yield 'Naruto';
  yield* ['Sakura', 'Sasuke'];
}
console.log([...team()]);
```

```output
{value: 1, done: false} 2
[1, 2, 3]
['Naruto', 'Sakura', 'Sasuke']
```

## Trap

Spreading an endless generator: `[...ids()]` never ends. Take a limited part first. `take` is one of the iterator helpers from ES2025.

## Follow-ups

### Where have you seen generators in real projects?

Redux-Saga uses them for side effects. Also custom iterables, paging through an API, and walking through a tree.

### Can you send a value into a generator?

Yes. `next(value)` becomes the result of the `yield` where it paused. Old libraries built async/await with this.
