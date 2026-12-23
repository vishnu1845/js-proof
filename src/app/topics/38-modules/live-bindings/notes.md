## Definition

An import is a **live binding**: a read-only view of the variable in the other module, not a copy of its value.

When the module changes the variable, you see the new value. You can't change it yourself.

## Example

```js run
const file = (code) => URL.createObjectURL(new Blob([code], { type: 'text/javascript' }));
const counter = await import(
  file(`
    export let count = 0;
    export function add() { count++; }
  `)
);

console.log(counter.count);
counter.add();
console.log(counter.count); // the new value, without a new import
```

```output
0
1
```

## How it works

With a normal `import { count } from './counter.js'` it's the same: the name `count` in your file points to the variable over there.

**You can only read it:**

```js run
const file = (code) => URL.createObjectURL(new Blob([code], { type: 'text/javascript' }));
const counter = await import(file(`export let count = 0;`));

try {
  counter.count = 5;
} catch (error) {
  console.log(error.name);
}
```

```output
TypeError
```

Only the module that owns the variable can assign to it. So it offers a function like `add()`. That makes it easy to find who changes something.

**An object can still be changed from outside,** because the binding is read-only, not the object:

```js run
const file = (code) => URL.createObjectURL(new Blob([code], { type: 'text/javascript' }));
const settings = await import(file(`export const config = { theme: 'dark' };`));

settings.config.theme = 'light'; // allowed, and everybody sees it
console.log(settings.config.theme);
```

```output
light
```

**Destructuring makes a copy** and cuts the link:

```js run
const file = (code) => URL.createObjectURL(new Blob([code], { type: 'text/javascript' }));
const counter = await import(file(`export let count = 0; export const add = () => count++;`));

const { count } = counter; // a normal copy of the value
counter.add();
console.log(count, counter.count);
```

```output
0 1
```

## Key points

- **CommonJS is different:** `const { count } = require('./counter')` copies the value at that moment.
- **`export default value`** exports the value itself, so it doesn't change later. Named exports are live.
- **Shared objects are shared.** Two files that import the same `config` can surprise each other.
- **In an interview:** "imports are live, read-only bindings".

## Remember

- Live: you see changes. Read-only: you can't make them.
- To change something, call a function of the module.
