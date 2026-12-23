## Definition

**Set methods** compare two sets: `union` joins them, `intersection` keeps what both have, and `difference` keeps what only the first one has.

They came with ES2025 and return a new `Set`. Three more answer yes or no: `isSubsetOf`, `isSupersetOf` and `isDisjointFrom`.

## Example

```js run
const frontend = new Set(['js', 'css', 'html']);
const backend = new Set(['js', 'sql']);

console.log([...frontend.union(backend)]);
console.log([...frontend.intersection(backend)]);
console.log([...frontend.difference(backend)]);
console.log([...frontend.symmetricDifference(backend)]);
```

```output
['js', 'css', 'html', 'sql']
['js']
['css', 'html']
['css', 'html', 'sql']
```

## How it works

| Method                     | Gives you                       |
| -------------------------- | ------------------------------- |
| `a.union(b)`               | everything from both            |
| `a.intersection(b)`        | what is in both                 |
| `a.difference(b)`          | in `a`, but not in `b`          |
| `a.symmetricDifference(b)` | in one of them, but not in both |
| `a.isSubsetOf(b)`          | is all of `a` in `b`?           |
| `a.isSupersetOf(b)`        | is all of `b` in `a`?           |
| `a.isDisjointFrom(b)`      | do they share nothing?          |

**The direction matters for `difference`.** That makes it perfect for "what changed?":

```js run
const before = new Set(['read', 'write']);
const after = new Set(['read', 'admin']);

console.log('added:', [...after.difference(before)]);
console.log('removed:', [...before.difference(after)]);
```

```output
added: ['admin']
removed: ['write']
```

**Check permissions** with `isSupersetOf`:

```js run
const user = new Set(['read', 'write', 'delete']);

console.log(user.isSupersetOf(new Set(['read', 'write'])));
console.log(user.isDisjointFrom(new Set(['admin'])));
```

```output
true
true
```

**The other side must be a `Set` or something like it** (with `size`, `has` and `keys`). A `Map` works, by its keys. An array throws:

```js run
const set = new Set([1, 2]);

try {
  set.union([2, 3]);
} catch (error) {
  console.log(error.name);
}
console.log([...set.union(new Set([2, 3]))]);
```

```output
TypeError
[1, 2, 3]
```

**The old way,** still asked in interviews: `filter` with `has`.

```js run
const a = [1, 2, 3, 4];
const b = new Set([2, 4, 6]);

console.log(a.filter((n) => b.has(n))); // intersection
console.log(a.filter((n) => !b.has(n))); // difference
```

```output
[2, 4]
[1, 3]
```

## Key points

- **They never change the original sets.** You always get a new one.
- **Arrays aren't accepted:** wrap them in `new Set(…)`.
- **Objects are still compared [[reference|by reference]],** so two sets of API objects rarely share anything. Compare ids.
- **Don't build on the order of an `intersection`.** Sort the result when the order matters.
- **Older browsers:** use the `filter` + `has` version or a [[polyfill|polyfill]].

## Remember

- `union` = all, `intersection` = both, `difference` = only the first.
- Without them: `filter` + `has`.
