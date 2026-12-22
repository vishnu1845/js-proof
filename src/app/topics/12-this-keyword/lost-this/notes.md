## Definition

A method **loses its `this`** when it's called without its object: stored in a variable, destructured, or passed as a callback to someone else (`setTimeout`, `map`, an event listener, a promise). The function still works, but the caller decides how to call it, usually as a plain call, so `this` becomes `undefined` (strict) or whatever the caller chooses.

## Example

```js run
const naruto = {
  ninja: 'Naruto',
  log() {
    console.log(this === undefined ? 'this: undefined' : `this.ninja: ${this.ninja}`);
  },
};

naruto.log(); // a method call: this = naruto

const log = naruto.log;
log(); // a plain call: this = undefined

setTimeout(naruto.log, 0); // the timer calls it with the global object
```

```output
this.ninja: Naruto
this: undefined
this.ninja: undefined
```

## How it works

`naruto.log` (without the parentheses) is just the **function value**. Writing it down doesn't save `naruto` anywhere. Whoever calls it later decides `this`:

- **Your own plain call** `log()`: default binding, `undefined` in strict code.
- **`setTimeout(fn)` / `setInterval(fn)`:** the browser calls it with `this` = the [[global-object|global object]] (`window`). `this.ninja` is then a global lookup, so you get `undefined`, or worse, a real global with the same name.
- **Array methods** like `map(fn)` and `forEach(fn)`: a plain call, unless you pass a second `thisArg` argument.
- **`addEventListener` with a regular function:** `this` is the element (lesson 8).
- **Destructuring** `const { log } = naruto`: same as copying into a variable.

Three fixes, all keeping the object with the call:

```js run
const sasuke = {
  ninja: 'Sasuke',
  log() {
    console.log(`this.ninja: ${this.ninja}`);
  },
};

setTimeout(() => sasuke.log(), 0); // 1. wrap it: the call keeps its dot
setTimeout(sasuke.log.bind(sasuke), 0); // 2. bind it: this is fixed (lesson 5)

const ninjas = ['Sasuke'].map(function () {
  return this.ninja;
}, sasuke); // 3. pass thisArg where the API offers one
console.log(ninjas);
```

```output
['Sasuke']
this.ninja: Sasuke
this.ninja: Sasuke
```

The wrapper arrow is usually the clearest. For class methods that are passed around a lot, an arrow-function field is the common fix (lesson 8).

## Key points

- **A method without its call (`obj.fn`) is just a function;** the object isn't saved.
- **Callbacks are called by someone else,** who decides `this`.
- **`setTimeout` calls with the global object,** array methods with `undefined` (or your `thisArg`).
- **Destructuring a method loses `this`** too.
- **Fixes:** wrap in an arrow (`() => obj.fn()`), `bind`, or a `thisArg` argument.
- **Strict mode helps:** a lost `this` is `undefined`, so `this.x` throws instead of silently reading a global.

## Remember

- Passing `obj.method` passes the function, not the object.
- Keep the object with the call: `() => obj.method()` or `obj.method.bind(obj)`.
