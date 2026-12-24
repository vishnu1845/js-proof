## Definition

The **stack** holds the running functions with their local variables. The **heap** is the big memory where **objects** live.

A variable with an object holds only a **reference**: the address of the object in the heap.

## Example

```js run
const a = { hp: 100 }; // the object is in the heap
const b = a; // only the address is copied

b.hp = 50;
console.log(a.hp, a === b);

let x = 100;
let y = x; // a number: the value itself is copied
y = 50;
console.log(x);
```

```output
50 true
100
```

## How it works

|         | Stack                                     | Heap                            |
| ------- | ----------------------------------------- | ------------------------------- |
| Holds   | function calls, simple values, references | objects, arrays, functions      |
| Size    | small (about 1 MB)                        | big (gigabytes)                 |
| Cleaned | at once when the function ends            | later, by the garbage collector |

```text
STACK                      HEAP
┌────────────────┐
│ heal()  hero ──┼───────► { name: 'Goku', hp: 100 }
├────────────────┤         ▲
│ main()  a ─────┼─────────┘
└────────────────┘
```

**The stack is small.** Too many calls inside each other and it's full:

```js run
const endless = () => 1 + endless(); // every call waits for the next one

try {
  endless();
} catch {
  console.log('the stack is full');
}
```

```output
the stack is full
```

(The error is a `RangeError`: "Maximum [[call-stack|call stack]] size exceeded".)

**Is it exactly like this?** It's a picture for understanding. Real engines are cleverer: V8 can also keep numbers in the heap or an object on the stack. What you can count on is the behavior: simple values are copied, objects are shared.

## Key points

- **A variable in a [[closure|closure]]** must live longer than its function, so it moves to the heap.
- **`const` protects the reference,** not the object behind it.
- **Passing an object to a function** costs nothing, no matter how big it is. Only the address is passed.

## Remember

- Stack: calls and simple values. Heap: objects.
- Variables hold the address, not the object.
