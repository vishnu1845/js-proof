## Definition

**Lazy** means a value is made only when somebody asks for it. So a generator can describe an **endless** sequence without endless memory.

You just must not ask for all of it.

## Example

```js run
function* naturals() {
  let n = 1;
  while (true) yield n++; // endless, and that's fine
}

for (const n of naturals()) {
  if (n > 3) break;
  console.log(n);
}
```

```output
1
2
3
```

## How it works

`while (true)` doesn't hang here, because the function pauses at every `yield`. The loop outside decides when it's enough.

**Take only what you need** with iterator helpers (ES2025):

```js run
function* fibonacci() {
  let [a, b] = [0, 1];
  while (true) {
    yield a;
    [a, b] = [b, a + b];
  }
}

console.log(fibonacci().take(8).toArray());
console.log(fibonacci().find((n) => n > 100));
```

```output
[0, 1, 1, 2, 3, 5, 8, 13]
144
```

**Lazy chains do less work.** With an array, `map` changes everything first. With an iterator, each value goes through the whole chain alone, and it stops when you have enough:

```js run
const check = (n) => {
  console.log('check', n);
  return n * n;
};

const list = [1, 2, 3, 4, 5, 6];
console.log(
  list
    .values()
    .map(check)
    .find((n) => n > 5),
); // stops at 3
```

```output
check 1
check 2
check 3
9
```

**Unique ids** are a small and useful example:

```js run
function* idGenerator(prefix) {
  for (let i = 1; ; i++) yield `${prefix}-${i}`;
}

const ids = idGenerator('user');
console.log(ids.next().value, ids.next().value);
```

```output
user-1 user-2
```

## Key points

- **Never spread an endless generator:** `[...naturals()]` runs until the memory is full.
- **`take`, `find`, `break`** are your exits.
- **Destructuring is safe:** `const [a, b] = naturals()` takes only two.
- **For normal small lists** arrays are simpler and just as fast.

## Remember

- Lazy: made on demand.
- Endless is fine, as long as the reader stops.
