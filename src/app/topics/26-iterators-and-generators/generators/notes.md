## Definition

A **generator** is a special function (**`function*`**) that can pause itself with **`yield`**, and resume from the same point on the next `next()` call.

Calling it runs nothing yet: you get an iterator. Each `yield` gives out one value and stops there.

## Example

```js run
function* steps() {
  console.log('start');
  yield 'boil water';
  console.log('go on');
  yield 'add noodles';
}

const recipe = steps(); // nothing is printed
console.log(recipe.next());
console.log(recipe.next().value);
console.log(recipe.next());
```

```output
start
{value: 'boil water', done: false}
go on
add noodles
{value: undefined, done: true}
```

## How it works

Each `next()` runs the function up to the next `yield`. All variables stay as they are while it's paused. So a generator remembers its place, without you saving anything.

**It's an iterator and an iterable,** so loops and spread work directly:

```js run
function* evens(max) {
  for (let n = 2; n <= max; n += 2) yield n;
}

for (const n of evens(6)) console.log(n);
console.log([...evens(10)]);
```

```output
2
4
6
[2, 4, 6, 8, 10]
```

**`return` ends it.** The returned value comes with `done: true`, so loops don't show it:

```js run
function* demo() {
  yield 1;
  return 2;
}

console.log([...demo()]);
const it = demo();
it.next();
console.log(it.next());
```

```output
[1]
{value: 2, done: true}
```

**`finally` runs when a loop stops early.** That's the place to close a file or a connection:

```js run
function* lines() {
  try {
    yield 'line 1';
    yield 'line 2';
  } finally {
    console.log('file closed');
  }
}

for (const line of lines()) {
  console.log(line);
  break;
}
```

```output
line 1
file closed
```

## Key points

- **The star** can stand anywhere between: `function* a`, `function *a`. In [[class|classes]]: `*items() {}`.
- **No arrow generators** exist.
- **`yield` works only directly in the generator,** not inside a [[callback|callback]] like `forEach`.
- **One pass:** a generator object is used up after the loop. Call the function again.
- **`async function*`** can also `await` (Topic 36).

## Remember

- `function*` + `yield`: pause and go on.
- Nothing runs before the first `next()`.
