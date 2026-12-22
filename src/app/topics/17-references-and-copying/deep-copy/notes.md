## Definition

A **deep copy** copies an object **and everything nested inside it**, so the copy shares nothing mutable with the original. The built-in way is **`structuredClone(value)`**, a Web API available in all modern browsers, workers, Node 17+ and Deno. It uses the same **structured clone algorithm** that `postMessage` and IndexedDB use, so it understands `Date`, `Map`, `Set`, `RegExp`, typed arrays, errors and even circular references.

## Example

```js run
const original = {
  name: 'Kakashi',
  joined: new Date('2026-01-15T00:00:00Z'),
  ninken: new Map([['Pakkun', 'pug']]),
  team: { members: ['Naruto', 'Sakura'] },
};
original.self = original; // a circular reference

const copy = structuredClone(original);
copy.team.members.push('Sasuke');
copy.ninken.set('Bull', 'bulldog');

console.log(original.team.members.length, original.ninken.size);
console.log(copy.joined instanceof Date, copy.joined.getUTCFullYear());
console.log(copy.self === copy, copy.self === original);
```

```output
2 1
true 2026
true false
```

## How it works

`structuredClone` walks the whole value and builds new objects for every level, keeping the same **shape**: two references to one object in the original become two references to one (new) object in the copy, and cycles stay cycles.

What it **can't** or **won't** keep:

| Input                                              | Result                                                          |
| -------------------------------------------------- | --------------------------------------------------------------- |
| Functions (including methods inside objects)       | throws `DataCloneError`                                         |
| DOM nodes, `WeakMap`, symbols as values            | throws `DataCloneError`                                         |
| Class instances                                    | copied as **plain objects**: the prototype and methods are lost |
| Getters                                            | read once; the copy has plain values                            |
| Symbol-keyed properties, non-enumerable properties | skipped                                                         |
| Frozen / sealed objects                            | the copy is a normal, mutable object                            |

```js run
class Ninja {
  constructor(name) {
    this.name = name;
  }
  greet() {
    return `I am ${this.name}`;
  }
}

const copy = structuredClone(new Ninja('Guy'));
console.log(copy instanceof Ninja, typeof copy.greet, copy.name);

try {
  structuredClone({ attack: () => 'Dynamic Entry' });
} catch (error) {
  console.log(error.name);
}
```

```output
false undefined Guy
DataCloneError
```

**When to deep copy:** before mutating data you don't own (an API response used elsewhere, a shared config), to snapshot state for undo, or to pass a safe copy to untrusted code. Deep copies cost time and memory proportional to the data's size, so for state updates the "copy only the changed path" pattern (lesson 4) is usually better.

For class instances, write a `clone()` method (or a `structuredClone` of the data plus `Object.setPrototypeOf`), or keep state as plain data. `structuredClone(value, { transfer: [buffer] })` can also **move** an `ArrayBuffer` instead of copying it.

## Key points

- **`structuredClone`** deep copies objects, arrays, Date, Map, Set, RegExp, typed arrays, errors and cycles.
- **Functions, DOM nodes, WeakMaps and [[symbol|symbols]] throw** `DataCloneError`.
- **Class instances lose their prototype;** [[accessor-property|getters]] become plain values.
- **Shared references and cycles keep their shape** in the copy.
- **Deep copies cost** time and memory; copy the changed path when you can.

## Remember

- Deep copy = `structuredClone(value)`, not JSON.
- It copies data, not behaviour: no functions, no classes.
