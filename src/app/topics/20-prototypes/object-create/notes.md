## Definition

**`Object.create(proto)`** (ES5) creates a new, empty object whose `[[Prototype]]` is `proto`. No constructor, no `new`: just the link. An optional second argument defines [[own-property|own properties]] with full control (writable, enumerable, getters). **`Object.create(null)`** creates an object with **no prototype at all**, a truly empty "dictionary".

## Example

```js run
const ninjaMethods = {
  intro() {
    return `I am ${this.name}`;
  },
};

const hinata = Object.create(ninjaMethods);
hinata.name = 'Hinata';

console.log(hinata.intro());
console.log(Object.getPrototypeOf(hinata) === ninjaMethods);
```

```output
I am Hinata
true
```

## How it works

`Object.create` is the most direct way to say "this object inherits from that one". It's also how inheritance between constructors is wired: `Child.prototype = Object.create(Parent.prototype)` (lesson 4).

**The second argument** takes property descriptors, the same format as `Object.defineProperty`. Anything you don't say defaults to `false`: not writable, not enumerable, not configurable.

**`Object.create(null)`** skips `Object.prototype`. Normal objects inherit names like `constructor`, `toString` and `hasOwnProperty`, which can collide with keys from data:

```js run
const normal = {};
const bare = Object.create(null);

console.log('constructor' in normal, 'toString' in normal);
console.log('constructor' in bare, 'toString' in bare);
console.log(Object.getPrototypeOf(bare));
```

```output
true true
false false
null
```

So a word counter built on `{}` breaks on the word "constructor": `counts['constructor']` already exists (it's the `Object` function). With `Object.create(null)` every key starts empty.

The trade-off: a null-prototype object has none of the usual methods. `String(bare)` or `` `${bare}` `` throws a `TypeError` (no `toString`), and `bare.hasOwnProperty` doesn't exist, so use `Object.hasOwn(bare, key)` and `Object.keys(bare)`.

For a real key-value store in modern code, a **`Map`** (Topic 25) is usually better still: any key type, a `size`, and no prototype keys at all. `Object.create(null)` is still common for plain lookup tables and in libraries.

## Key points

- **`Object.create(proto)`** makes an empty object linked to `proto`.
- **Second argument:** property descriptors (missing flags default to `false`).
- **`Object.create(null)`:** no prototype, no inherited keys like `constructor` or `toString`.
- **Null-prototype objects** are safe dictionaries but lack the usual methods.
- **Use `Object.hasOwn` and `Object.keys`** with them.
- **For key-value data, consider `Map`.**

## Remember

- `Object.create(proto)` links without a constructor.
- `Object.create(null)` gives a clean dictionary with nothing inherited.
