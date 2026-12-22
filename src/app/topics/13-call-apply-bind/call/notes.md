## Definition

`fn.call(thisArg, arg1, arg2, …)` **calls `fn` right away**, with `this` set to `thisArg` and the arguments passed one by one. It's the most direct form of explicit binding (Topic 12): same function, any object as `this`, for just this one call.

## Example

```js run
function describe(rank, village) {
  return `${this.name}: ${rank} of the ${village}`;
}

const kakashi = { name: 'Kakashi' };
const gaara = { name: 'Gaara' };

console.log(describe.call(kakashi, 'Jonin', 'Leaf'));
console.log(describe.call(gaara, 'Kazekage', 'Sand'));
```

```output
Kakashi: Jonin of the Leaf
Gaara: Kazekage of the Sand
```

## How it works

`call` is a method every function inherits from `Function.prototype`. Inside it, `this` is the function you called `call` on, so `describe.call(kakashi, …)` means "run `describe` with `this = kakashi`". It returns whatever the function returns.

Three classic uses:

- **Reusing a function on different objects**, as above, without adding it as a method to each.
- **Constructor chaining:** in a [[constructor-function|constructor function]], `Parent.call(this, name)` runs the parent's setup on the new object (Topic 20, lesson 4). `super(name)` does this in classes.
- **Calling a built-in method on any value**, even one that doesn't have it. The most famous is the type check below.

```js run
const tag = (value) => Object.prototype.toString.call(value);

console.log([tag([]), tag(null), tag(new Date(0)), tag(/ninja/), tag(5)]);
```

```output
['[object Array]', '[object Null]', '[object Date]', '[object RegExp]', '[object Number]']
```

`typeof` says `'object'` for arrays, `null` and dates alike; `Object.prototype.toString` called on the value tells them apart.

**`thisArg` rules:** in strict code (modules, classes) the function gets exactly what you pass, even `null` or a [[primitive|primitive]]. In sloppy code, `null`/`undefined` become the [[global-object|global object]] and primitives get wrapped. Arrow functions ignore `thisArg` completely.

## Key points

- **`fn.call(thisArg, ...args)`** calls `fn` now, with that `this`.
- **Arguments are listed one by one.**
- **Returns `fn`'s return value.**
- **Uses:** reuse a function across objects, constructor chaining, `Object.prototype.toString.call(x)`.
- **Arrow functions ignore the `thisArg`.**

## Remember

- `call` = "call it now, with this `this`".
- `Object.prototype.toString.call(value)` gives a precise type tag.
