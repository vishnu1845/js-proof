## Definition

**Method borrowing** means calling one object's method on a different object with `call` or `apply`, without copying it over. It works because many built-in methods are **generic**: `Array.prototype` methods only need `this` to have a `length` and numbered properties, so they run on any **array-like** object: `arguments`, strings, DOM lists, or plain objects shaped like arrays.

## Example

```js run
function team() {
  // arguments is array-like: it has length and indexes, but no join or map
  return Array.prototype.join.call(arguments, ' & ');
}
console.log(team('Naruto', 'Sasuke', 'Sakura'));

const letters = Array.prototype.map.call('ino', (c) => c.toUpperCase());
console.log(letters);

const scroll = { 0: 'fire', 1: 'water', length: 2 };
console.log(Array.prototype.includes.call(scroll, 'water'));
```

```output
Naruto & Sasuke & Sakura
['I', 'N', 'O']
true
```

## How it works

Look at what a method like `join` does: it reads `this.length`, then `this[0]`, `this[1]` and so on. Nothing in that needs a real array. With `call`, you choose what `this` is, so the method works on anything with that shape. Even methods that **change** the array work, as long as the object can be modified:

```js run
const scroll = { 0: 'fire', length: 1 };
Array.prototype.push.call(scroll, 'wind'); // sets scroll[1] and updates length
console.log(scroll.length, scroll[1], Array.isArray(scroll));
```

```output
2 wind false
```

**Common borrowings, and their modern replacements:**

| Borrowed                                         | Modern way                               |
| ------------------------------------------------ | ---------------------------------------- |
| `Array.prototype.slice.call(arguments)`          | rest parameters, `Array.from(arguments)` |
| `Array.prototype.forEach.call(nodeList, fn)`     | `nodeList.forEach(fn)` or `for...of`     |
| `Array.prototype.map.call(str, fn)`              | `[...str].map(fn)` (also emoji-safe)     |
| `Object.prototype.hasOwnProperty.call(obj, key)` | `Object.hasOwn(obj, key)`                |
| `Object.prototype.toString.call(x)`              | still the way (type tags)                |

Borrowing `hasOwnProperty` used to be important: calling `obj.hasOwnProperty(key)` fails for objects made with `Object.create(null)` and can be fooled by an object with its own `hasOwnProperty` key. `Object.hasOwn` (ES2022) fixes both.

You'll still meet borrowing in older code and in interviews; in new code, converting to a real array (`Array.from`, spread) is usually clearer.

## Key points

- **Borrowing:** `Something.prototype.method.call(otherObject, …)`.
- **Array methods are generic:** they work on anything with `length` and indexes.
- **Typical targets:** `arguments`, strings, NodeLists, array-like objects.
- **Modern code converts** with `Array.from` or spread instead.
- **`Object.hasOwn`** replaces borrowing `hasOwnProperty`.

## Remember

- Array methods only need `length` and indexes, so `call` can lend them to any array-like.
- `Array.from(arrayLike)` is the modern alternative.
