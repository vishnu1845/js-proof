## Definition

Four methods add and remove items at the **ends** of an array, and all four **change the array in place**: **`push(...items)`** adds to the end and **`pop()`** removes the last item; **`unshift(...items)`** adds to the start and **`shift()`** removes the first item. `push` and `unshift` return the **new length**; `pop` and `shift` return the **removed item** (or `undefined` if the array was empty).

## Example

```js run
const queue = ['Luffy', 'Zoro'];

console.log(queue.push('Nami', 'Usopp')); // new length
console.log(queue.unshift('Shanks')); // new length
console.log(queue.pop(), queue.shift()); // removed items
console.log(queue, [].pop());
```

```output
4
5
Usopp Shanks
['Luffy', 'Zoro', 'Nami'] undefined
```

## How it works

|        | End                  | Start                  |
| ------ | -------------------- | ---------------------- |
| Add    | `push` → new length  | `unshift` → new length |
| Remove | `pop` → removed item | `shift` → removed item |

**Stacks and queues.** `push` + `pop` is a **stack** (last in, first out: undo history, [[call-stack|call stack]]). `push` + `shift` is a **queue** (first in, first out: task lists, BFS).

**Speed.** `push` and `pop` only touch the end, so they're fast (O(1)). `shift` and `unshift` must renumber every other item, so they get slower as the array grows (O(n)). For big queues, keep a "head" index instead of shifting, or use a linked list or ring buffer.

**Return values trip people up:** `const list = arr.push(x)` stores a **number**, not the array. To build a new array, use spread instead.

**Immutable versions.** In code that mustn't change the original (state in React, Angular signals, Redux, function parameters), create new arrays instead:

| Mutating         | New array instead                                    |
| ---------------- | ---------------------------------------------------- |
| `arr.push(x)`    | `[...arr, x]`                                        |
| `arr.unshift(x)` | `[x, ...arr]`                                        |
| `arr.pop()`      | `arr.slice(0, -1)` (read the item with `arr.at(-1)`) |
| `arr.shift()`    | `arr.slice(1)` (read it with `arr[0]`)               |

## Key points

- **`push`/`pop` work on the end; `unshift`/`shift` on the start.**
- **All four mutate** the array.
- **`push`/`unshift` return the new length;** `pop`/`shift` return the removed item.
- **`shift`/`unshift` are O(n)** on large arrays.
- **Immutable:** `[...arr, x]`, `[x, ...arr]`, `slice(0, -1)`, `slice(1)`.

## Remember

- `push` returns a length, not the array.
- Stack: push + pop. Queue: push + shift.
