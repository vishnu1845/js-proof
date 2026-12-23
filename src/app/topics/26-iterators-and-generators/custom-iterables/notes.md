## Definition

You make an object **iterable** by giving it a method **`[Symbol.iterator]()`** that returns an iterator.

After that, `for...of`, spread and [[destructuring|destructuring]] work with your object.

## Example

```js run
const countdown = {
  from: 3,
  [Symbol.iterator]() {
    let n = this.from;
    return {
      next: () => (n > 0 ? { value: n--, done: false } : { value: undefined, done: true }),
    };
  },
};

console.log([...countdown]);
for (const n of countdown) console.log(n);
```

```output
[3, 2, 1]
3
2
1
```

## How it works

The position (`n`) lives **inside** the method. So every loop gets its own iterator and starts at the beginning. That's why the example works twice.

**With a generator it's much shorter.** `*[Symbol.iterator]()` writes the `next` part for you:

```js run
class Team {
  #members = [];

  add(name) {
    this.#members.push(name);
    return this;
  }
  *[Symbol.iterator]() {
    yield* this.#members;
  }
}

const team = new Team().add('Naruto').add('Sakura');
console.log([...team]);
const [leader] = team;
console.log(leader);
```

```output
['Naruto', 'Sakura']
Naruto
```

The outside can read the members, but it can't touch the private array. That's a nice way to hide how something is stored.

**A linked list** has no indexes, but it can still be looped over:

```js run
const list = { value: 'a', next: { value: 'b', next: { value: 'c', next: null } } };

list[Symbol.iterator] = function* () {
  for (let node = this; node; node = node.next) yield node.value;
};
console.log([...list]);
```

```output
['a', 'b', 'c']
```

## Key points

- **Return a new iterator each time,** or the second loop is empty.
- **`return()` for cleaning up** is optional: it's called when a loop ends early.
- **Prefer a generator.** Writing `next()` by hand is mostly for interviews and for understanding.
- **Good uses:** collections, trees, ranges, pages of results.

## Remember

- `[Symbol.iterator]()` returns something with `next()`.
- `*[Symbol.iterator]() { yield … }` is the short way.
