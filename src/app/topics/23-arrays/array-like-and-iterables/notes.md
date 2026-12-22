## Definition

An **[[array-like|array-like]]** is any object with a numeric **`length`** and values at indexes `0`, `1`, …: `arguments`, DOM `NodeList`s, strings, `{ length: 2, 0: 'a', 1: 'b' }`. An **iterable** is any object with a **`Symbol.iterator`** method (Topic 26): arrays, strings, Sets, Maps, generators, `NodeList`s. Neither has to be a real array, so array methods like `map` may be missing. **`Array.from`** converts both kinds into a real array; spread (`[...x]`) and `for...of` only accept iterables.

## Example

```js run
const arrayLike = { length: 2, 0: 'Levi', 1: 'Hange' }; // array-like, not iterable
const iterable = new Set(['Erwin', 'Mike']); // iterable, not array-like

console.log(Array.from(arrayLike), Array.from(iterable));
console.log([...iterable], typeof arrayLike.map);

try {
  console.log([...arrayLike]);
} catch (error) {
  console.log(error.name); // not iterable
}

console.log(Array.prototype.map.call(arrayLike, (name) => name.toUpperCase())); // borrowing works
```

```output
['Levi', 'Hange'] ['Erwin', 'Mike']
['Erwin', 'Mike'] undefined
TypeError
['LEVI', 'HANGE']
```

## How it works

|                                     | Array-like                                             | Iterable                                            |
| ----------------------------------- | ------------------------------------------------------ | --------------------------------------------------- |
| Needs                               | `length` + indexes                                     | `[Symbol.iterator]()`                               |
| Examples                            | `arguments`, strings, `NodeList`, `{ length }` objects | arrays, strings, Sets, Maps, generators, `NodeList` |
| `Array.from(x)`                     | ✓                                                      | ✓                                                   |
| `[...x]`, `for...of`, destructuring | ✗ (`TypeError`)                                        | ✓                                                   |
| `Array.prototype.method.call(x, …)` | ✓                                                      | only if also array-like                             |

Strings and `NodeList`s are **both**. Sets and Maps are iterable but **not** array-like (no indexes). `arguments` is both in modern engines, but use [[rest-parameter|rest parameters]] instead (Topic 09).

**Why array-likes exist:** older APIs (the DOM, `arguments`) predate ES2015 iterables. Many array methods are deliberately **generic**: they only need `length` and indexes, so you can borrow them with `call` (Topic 13). That's how `Array.prototype.slice.call(arguments)` used to convert things.

**Converting, from best to worst:**

1. `Array.from(x)` handles both kinds and can map in one step: `Array.from(nodeList, (el) => el.textContent)`.
2. `[...x]` for iterables.
3. `Array.prototype.slice.call(x)` for array-likes (old code).

**Checking:** `Array.isArray(x)` for real arrays; `x != null && typeof x[Symbol.iterator] === 'function'` for iterables; `typeof x?.length === 'number'` for a rough array-like check.

## Key points

- **Array-like = `length` + indexes;** iterable = `Symbol.iterator`.
- **`Array.from`** converts both; spread and `for...of` need an iterable.
- **Strings and `NodeList`s are both;** Sets and Maps are only iterable.
- **Generic array methods** work on array-likes via `call`.
- **Neither is a real array** until converted (`Array.isArray` is `false`).

## Remember

- Not sure what you've got? `Array.from(x)`.
- `[...x]` fails on plain array-like objects.
