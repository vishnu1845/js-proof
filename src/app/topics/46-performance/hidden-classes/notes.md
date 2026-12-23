## Definition

Engines give objects with the **same properties in the same order** a common plan, called a **hidden [[class|class]]** or **shape**. Then they can find a property without searching.

So keep your objects in the same form.

## Example

```js run
// Same shape: x, then y
const a = { x: 1, y: 2 };
const b = { x: 3, y: 4 };

// Another shape: y, then x
const c = { y: 6, x: 5 };

const sum = (points) => points.reduce((total, point) => total + point.x, 0);
console.log(sum([a, b, c])); // the result is the same, only the speed can differ
```

```output
9
```

## How it works

In theory every `point.x` is a search in a dictionary. But with a shape the engine knows: "`x` is always at place 0".

At each spot in the code the engine remembers what it has seen. That's the **inline cache**:

| It has seen   | Name        | Speed     |
| ------------- | ----------- | --------- |
| one shape     | monomorphic | very fast |
| 2 to 4 shapes | polymorphic | fast      |
| many          | megamorphic | slower    |

**How to help the engine,** without ugly code:

```js run
class Hero {
  constructor(name, power = null) {
    this.name = name; // always the same properties, in the same order
    this.power = power; // null instead of leaving it out
  }
}

const team = [new Hero('Goku', 9001), new Hero('Hercule')];
console.log(team.map((hero) => Object.keys(hero).join()));
```

```output
['name,power', 'name,power']
```

- Set all properties **at the start**, in the same order. Unknown yet? Use `null`.
- **Don't `delete`** in hot code. Set it to `null` or `undefined`, or use a `Map`.
- **Don't mix types** in one property or array: always a number, or always text.
- **Arrays without [[sparse-array|holes]]:** `new Array(1000)` with gaps is slower to read.

**The JIT compiler.** Code that runs often is turned into fast machine code, based on what was seen until now. If suddenly another type comes, the engine throws that code away and starts again ("deoptimization").

## Key points

- **It matters only in very hot code:** games, charts, parsers. In a normal app, the network and the DOM are the slow parts.
- **Classes and factory functions** give you equal shapes for free.
- **It's an implementation detail.** Engines change. Never write unreadable code for it.

## Remember

- Same properties, same order → fast.
- No `delete` in hot loops.
