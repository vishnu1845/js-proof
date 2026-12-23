## Definition

**`Iterator.concat(a, b, …)`** joins several iterables into one lazy iterator: first all values of `a`, then all of `b`.

It came with ES2026. It's `concat` for things that aren't arrays.

## Example

```js run
const team = new Set(['Goku', 'Gohan']);
const guests = ['Piccolo'];

console.log(Iterator.concat(team, guests).toArray());
```

```output
['Goku', 'Gohan', 'Piccolo']
```

## How it works

Before, you wrote a small generator, or spread everything into a new array:

```js run
function* concat(...sources) {
  for (const source of sources) yield* source;
}

console.log([...concat([1, 2], new Set([3]))]);
console.log([...[1, 2], ...new Set([3])]); // fine for small lists
```

```output
[1, 2, 3]
[1, 2, 3]
```

**It's lazy.** The second source is opened only when the first one is finished:

```js run
function* source(name) {
  console.log('open', name);
  yield name;
}

const all = Iterator.concat(source('A'), source('B'));
console.log(all.next().value);
console.log(all.next().value);
```

```output
open A
A
open B
B
```

**Only objects are accepted.** A string throws, because joining single letters is almost always a mistake:

```js run
try {
  Iterator.concat('ab', ['c']);
} catch (error) {
  console.log(error.name);
}
```

```output
TypeError
```

## Key points

- **The result has all iterator helpers:** `Iterator.concat(a, b).filter(…).take(5)`.
- **An endless first source** means the second one is never reached.
- **New:** in all major browsers since March 2026. For older ones use the generator above.

## Remember

- `Iterator.concat(a, b)` = `yield* a; yield* b;`.
- Lazy, and used up after one pass.
