## Definition

Functions are **objects** (callable ones): `typeof fn` is `'function'`, but they have properties like any object. Two are built in: **`name`** (the function's name, inferred from the variable when it's anonymous) and **`length`** (how many parameters it declares, up to the first default or [[rest-parameter|rest parameter]]). You can add your [[own-property|own properties]] too, and methods like `call`, `apply` and `bind` come from `Function.prototype`.

## Example

```js run
function train(ninja, hours) {}
const rest = (first, ...others) => {};
const withDefault = function (a, b = 2, c) {};

console.log(typeof train, train instanceof Object);
console.log([train.name, rest.name, withDefault.name]);
console.log([train.length, rest.length, withDefault.length]);
```

```output
function true
['train', 'rest', 'withDefault']
[2, 1, 1]
```

## How it works

**`name`** is used in stack traces and DevTools, which is why named functions make debugging easier. For anonymous functions, the engine **infers** the name from where it's assigned (variable, property, default value); [[bound-function|bound functions]] are named `'bound train'`; methods use their key.

**`length`** counts parameters **before** the first one with a default or the rest parameter. Libraries use it, for example to decide how to call a [[callback|callback]] or when a curried function has enough arguments (Topic 14).

**Custom properties** let a function carry data along with it: a cache, a counter, a version or settings:

```js run
function fib(n) {
  if (n in fib.cache) return fib.cache[n];
  const result = n < 2 ? n : fib(n - 1) + fib(n - 2);
  fib.cache[n] = result;
  return result;
}
fib.cache = {}; // a property on the function object

console.log(fib(50), Object.keys(fib.cache).length);
```

```output
12586269025 51
```

A [[closure|closure]] (Topic 11) is usually the cleaner way to keep private state, because properties are public and can be changed by anyone. Still, the function-object view explains a lot: you can pass functions around, compare them by reference (`fnA === fnB`), and inspect them.

`fn.toString()` returns the source code text of the function; avoid building logic on it.

## Key points

- **Functions are callable objects;** `typeof` gives `'function'`.
- **`name`** is set or inferred, and shows in stack traces.
- **`length`** counts parameters before the first default or rest one.
- **You can add properties,** like a cache or counter.
- **`call`, `apply`, `bind`** are methods every function inherits.

## Remember

- A function is an object you can call.
- `length` stops counting at the first default or rest parameter.
