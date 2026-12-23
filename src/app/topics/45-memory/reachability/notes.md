## Definition

JavaScript frees memory by itself. The rule is **reachability**: an object lives as long as your code can still get to it. What can't be reached is garbage.

The search starts at the **roots**: global variables and running functions.

## Example

```js run
let hero = { name: 'Goku', son: { name: 'Gohan' } };
const son = hero.son;

hero = null; // nobody can reach Goku now → garbage
console.log(son.name); // Gohan is still reachable
```

```output
Gohan
```

## How it works

Think of a chain that starts at a root. Every object that the chain touches is alive:

```text
root ──► team ──► [ Naruto ──► { rank } , Sakura ]
                                              (Sasuke, no arrow → garbage)
```

**What are roots?** Global variables, variables of functions that are running right now, and things the browser holds: timers, event listeners, the DOM.

**A [[closure|closure]] keeps variables alive,** as long as the function itself is reachable:

```js run
function createCounter() {
  const history = []; // lives as long as the returned function
  return () => history.push('x');
}

let count = createCounter();
count();
console.log(count());
count = null; // now history can go, too
```

```output
2
```

**Two objects that only know each other are garbage,** too. Nobody from outside can reach them. (Very old browsers had a problem with that. Today it's no issue.)

```js run
let a = { name: 'A' };
let b = { name: 'B', friend: a };
a.friend = b;

a = null;
b = null; // a circle, but no way in → garbage
console.log(a, b);
```

```output
null null
```

## Key points

- **You can't free memory by hand.** You can only let go of the references.
- **`delete` removes a property,** it doesn't free memory directly.
- **Setting to `null`** is only needed for things that live long, like global variables. Local variables disappear by themselves.
- **When it happens** is decided by the engine. You can't see it or force it.

## Remember

- Reachable = alive. Not reachable = garbage.
- A leak = something is still reachable that you don't need.
