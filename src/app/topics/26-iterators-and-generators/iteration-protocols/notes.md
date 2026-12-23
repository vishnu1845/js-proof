## Definition

An **iterable** has a `[Symbol.iterator]()` method that returns an iterator. An **iterator** has a **`next()`** method that returns `{ value, done }`.

So you can loop over an iterable with `for...of`, and an iterator gives the values one by one and remembers its position. Arrays, strings, Maps and Sets are iterable.

## Example

```js run
const crew = ['Luffy', 'Zoro'];
const iterator = crew[Symbol.iterator]();

console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
```

```output
{value: 'Luffy', done: false}
{value: 'Zoro', done: false}
{value: undefined, done: true}
```

## How it works

Two simple rules ("protocols") that every object can follow:

- **Iterable:** has a method `[Symbol.iterator]()` that returns an iterator.
- **Iterator:** has a method `next()` that returns `{ value, done }`.

**`for...of` is just this loop:**

```js run
const word = 'Go!';

const iterator = word[Symbol.iterator]();
let step = iterator.next();
while (!step.done) {
  console.log(step.value);
  step = iterator.next();
}

for (const letter of word) console.log(letter); // the same
```

```output
G
o
!
G
o
!
```

**Many things use this protocol:** spread, [[destructuring|destructuring]], `Array.from`, `new Set(…)`, `new Map(…)`, `Promise.all`, `yield*`. If something is iterable, it works with all of them:

```js run
const map = new Map([
  ['a', 1],
  ['b', 2],
]);

console.log([...map.keys()]);
const [first] = map;
console.log(first);
console.log(Math.max(...map.values()));
```

```output
['a', 'b']
['a', 1]
2
```

**Plain objects aren't iterable.** Use `Object.entries(obj)`:

```js run
const hero = { name: 'Goku', level: 9 };

try {
  for (const x of hero) console.log(x);
} catch (error) {
  console.log(error.name);
}
for (const [key, value] of Object.entries(hero)) console.log(key, value);
```

```output
TypeError
name Goku
level 9
```

## Key points

- **An iterator is used up** after one pass. An iterable can give you a new one each time.
- **`value` of the last step** (`done: true`) is ignored by `for...of`.
- **Leaving the loop early** with `break` calls `iterator.return()`, if it exists, so it can clean up.
- **Built-in iterators are iterable too,** so `for (const x of map.keys())` works.

## Remember

- Iterable: has `[Symbol.iterator]()`. Iterator: has `next()`.
- `next()` → `{ value, done }`.
