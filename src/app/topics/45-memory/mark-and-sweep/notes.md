## Definition

**Mark and sweep** is how the [[garbage-collection|garbage collector]] (GC) works. **Mark:** start at the roots and mark everything that can be reached. **Sweep:** delete everything without a mark.

All modern engines are based on it.

## Example

```js run
const heap = new Map([
  ['Naruto', ['Sasuke']],
  ['Sasuke', []],
  ['Orochimaru', ['Sasuke']], // nobody points at him
]);

const marked = new Set();
const mark = (name) => {
  if (marked.has(name)) return;
  marked.add(name);
  heap.get(name).forEach(mark);
};

mark('Naruto'); // 1. mark, starting from the root
for (const name of heap.keys()) if (!marked.has(name)) heap.delete(name); // 2. sweep
console.log([...heap.keys()]);
```

```output
['Naruto', 'Sasuke']
```

## How it works

While the collector works, your code may have to wait. A big heap would mean a long break, and the animation would stutter. So engines use tricks:

- **Generations.** Most objects die young, like a temporary array in a function. New objects go into a small "young" space that's cleaned often and quickly. What survives two times moves to the "old" space, which is cleaned rarely.
- **In small steps.** The marking is cut into short pieces.
- **In parallel.** Other threads help.

**What does it mean for you?** Usually nothing. Short-living objects are cheap, so write clean code with `map` and spread. Only in very hot code, like a game loop with 60 frames per second, avoid making thousands of objects per frame.

**The older idea, reference counting:** count how many arrows point at an object, and delete it at 0. It fails with circles: two objects that point at each other never get to 0.

## Key points

- **You can't start it** from normal code. `gc()` exists only with a special flag for tests.
- **Never build logic on it.** `WeakRef` and `FinalizationRegistry` tell you when something was cleaned, but maybe late or never.
- **Saw-tooth in the memory chart:** goes up, drops, goes up, drops. That's healthy. If the low points get higher and higher, you have a leak.

## Remember

- Mark what's reachable, sweep the rest.
- Young objects are cheap, old ones cost more.
