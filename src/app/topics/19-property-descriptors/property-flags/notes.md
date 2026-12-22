## Definition

Every property has hidden settings called **attributes**, described by a **property descriptor**. A **data property** has a `value` plus three flags: **`writable`** (can the value change?), **`enumerable`** (does it show up in `Object.keys`, `for...in`, spread and JSON?) and **`configurable`** (can it be deleted, or its flags changed?). An **accessor property** has `get`/`set` functions instead of `value`/`writable`. Read them with `Object.getOwnPropertyDescriptor(obj, key)` (ES5).

## Example

```js run
const ninja = { name: 'Kakashi' };

console.log(Object.getOwnPropertyDescriptor(ninja, 'name'));
console.log(Object.getOwnPropertyDescriptor(Math, 'PI'));
console.log(Object.getOwnPropertyDescriptor([1, 2], 'length'));
```

```output
{value: 'Kakashi', writable: true, enumerable: true, configurable: true}
{value: 3.141592653589793, writable: false, enumerable: false, configurable: false}
{value: 2, writable: true, enumerable: false, configurable: false}
```

## How it works

Properties you create by **assignment or in a literal** get all three flags `true`. Properties created with `Object.defineProperty` (lesson 2) default every flag to **`false`**. Built-ins use the flags a lot: `Math.PI` is locked, and array `length` is writable but hidden from key listings.

What each flag blocks, and what happens when you try anyway:

| Flag set to `false` | Blocks                                                           | Sloppy code              | Strict code (modules, classes) |
| ------------------- | ---------------------------------------------------------------- | ------------------------ | ------------------------------ |
| `writable`          | changing the value with `=`                                      | silently ignored         | `TypeError`                    |
| `enumerable`        | appearing in `Object.keys`, `for...in`, spread, `JSON.stringify` | —                        | —                              |
| `configurable`      | `delete`, changing flags, switching data ↔ accessor              | `delete` returns `false` | `TypeError`                    |

```js run
const scroll = {};
Object.defineProperty(scroll, 'jutsu', { value: 'Chidori', enumerable: true }); // writable: false

try {
  scroll.jutsu = 'Rasengan'; // this page runs as a module: strict mode
} catch (error) {
  console.log(error.name);
}
console.log(scroll.jutsu, Object.keys(scroll));
```

```output
TypeError
Chidori ['jutsu']
```

Two details about `configurable: false`:

- It's a **one-way door**: you can't make the property configurable again.
- You can still change `writable` from `true` to `false` (never back), and if the property is writable you can still change its value.

`writable` only stops **assignment** to that property; it doesn't make a nested object immutable (`obj.list.push(…)` still works if `list` is an array), and `configurable: true` would still let you redefine it.

## Key points

- **Data property:** `value`, `writable`, `enumerable`, `configurable`.
- **Accessor property:** `get`, `set`, `enumerable`, `configurable`.
- **Assignment and literals → all flags `true`;** `defineProperty` → all `false` by default.
- **Writing a read-only property:** ignored in sloppy code, `TypeError` in strict code.
- **`configurable: false` is permanent.**

## Remember

- `Object.getOwnPropertyDescriptor(obj, key)` shows a property's flags.
- Strict code throws where sloppy code silently fails.
