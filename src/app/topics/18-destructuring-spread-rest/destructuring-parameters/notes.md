## Definition

A function parameter can be a **[[destructuring|destructuring]] pattern**: `function attack({ name, power = 1 }) {}`. The argument is destructured when the function is called. With an object pattern this gives **named options**: callers pass `{ power: 9000 }` in any order and skip what they don't need. Add `= {}` to the whole parameter so the function also works when called with no argument.

## Example

```js run
function createFighter({ name, power = 100, transform = false } = {}) {
  return `${name ?? 'Unknown'}: ${power}${transform ? ' (SSJ)' : ''}`;
}

console.log(createFighter({ name: 'Goku', transform: true }));
console.log(createFighter({ power: 5, name: 'Mr. Satan' })); // order doesn't matter
console.log(createFighter()); // works thanks to = {}
```

```output
Goku: 100 (SSJ)
Mr. Satan: 5
Unknown: 100
```

## How it works

A parameter pattern behaves exactly like `const pattern = argument` at the start of the function. So all the rules from lessons 1–3 apply, including the trap: **destructuring `undefined` throws**. Without `= {}`, `createFighter()` would be a `TypeError` before the body runs.

**Named options beat long positional lists.** Compare:

- `createUser('Goku', 'Earth', true, false, 3)`: what does `false` mean?
- `createUser({ name: 'Goku', planet: 'Earth', admin: true, level: 3 })`: self-explaining, order-free, easy to extend.

A good rule: up to two or three obvious positional parameters, then an options object for the rest, as in `fetch(url, { method, headers })` or `addEventListener(type, handler, { once: true })`.

**Two layers of defaults** work differently:

```js run
function demo({ a = 'inner' } = { a: 'outer' }) {
  return a;
}

console.log(demo()); // no argument: the whole default object is used
console.log(demo({})); // an object without a: the property default is used
console.log(demo({ a: null })); // null is a value
```

```output
outer
inner
null
```

Usually you want `= {}` as the outer default and put the real defaults on each property, so partial options still get defaults.

Array patterns work as parameters too, which is handy with `Object.entries`: `entries.map(([key, value]) => …)`.

## Key points

- **Parameters can be patterns:** `function f({ a, b = 2 })`, `([key, value]) => …`.
- **Named options:** any order, skip what you don't need, self-documenting calls.
- **Add `= {}`** to the parameter, or calling without an argument throws.
- **Property defaults** for partial options; the outer default only for a missing argument.
- **Defaults replace `undefined` only.**

## Remember

- `function f({ option = x } = {})` is the safe options pattern.
- Many parameters? Take one options object instead.
