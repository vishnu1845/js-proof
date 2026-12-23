## Definition

A **[[polyfill|polyfill]]** is your own version of a built-in method, for browsers that don't have it. In interviews it shows that you know **exactly** how the method works.

The pattern for arrays is always: a loop, the [[callback|callback]] with `(value, index, array)`, and the right return value.

## Example

```js run
function myMap(list, callback) {
  const result = [];
  for (let i = 0; i < list.length; i++) {
    result.push(callback(list[i], i, list));
  }
  return result;
}

console.log(myMap([1, 2, 3], (n, i) => n * i));
```

```output
[0, 2, 6]
```

## How it works

**The same loop, five methods.** Only the middle changes:

| Method           | In the loop                             | At the end       |
| ---------------- | --------------------------------------- | ---------------- |
| `forEach`        | call                                    | `undefined`      |
| `map`            | push the result                         | the new array    |
| `filter`         | push the value, if the result is truthy | the new array    |
| `find`           | return the value, if truthy             | `undefined`      |
| `some` / `every` | return early                            | `false` / `true` |
| `reduce`         | `acc = callback(acc, …)`                | `acc`            |

**On the prototype,** as it's often asked. Then the array is `this`, so you need a normal function:

```js run
Object.defineProperty(Array.prototype, 'myFilter', {
  value(callback, thisArg) {
    const result = [];
    for (let i = 0; i < this.length; i++) {
      if (i in this && callback.call(thisArg, this[i], i, this)) result.push(this[i]);
    }
    return result;
  },
});

console.log([5, 12, 8].myFilter((n) => n > 6));
```

```output
[12, 8]
```

**The details that give extra points:**

- **Holes are skipped:** `i in this`.
- **`thisArg`:** the second argument of most methods.
- **`reduce` without a start value** takes the first item, and throws a `TypeError` for an empty array.
- **Not [[enumerable|enumerable]]** (`defineProperty`), or the method appears in every `for...in`.

## Key points

- **Say first what the method does,** with input, output and edge cases. Then write.
- **In real projects** don't write polyfills by hand: `core-js` has them all. And never change prototypes in your own code.
- **Practice more:** `map`, `filter`, `some` and `groupBy` are in Topic 24, `reduce` and `flat` in the problems section.

## Remember

- Loop + callback `(value, index, array)` + the right return value.
- Extra points: [[sparse-array|holes]], `thisArg`, the empty array.
