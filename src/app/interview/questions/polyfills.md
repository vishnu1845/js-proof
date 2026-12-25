## Remember

A **polyfill** is code that adds a missing feature to an old browser. A **transpiler** rewrites new syntax into old syntax.

## Answer

If a browser has no `Array.prototype.at`, I can add it with normal JavaScript: that is a polyfill. But I can't add `?.` that way, because an old browser can't even read the file. A tool like Babel or TypeScript has to rewrite it before.

## Add this

- Always check first: `if (!Array.prototype.at)`. The built-in version is faster and correct.
- Ship only what your browsers need. Core-js with a browser list does that.

## Proof

```js run
function myAt(index) {
  const i = Math.trunc(index) || 0;
  return this[i < 0 ? this.length + i : i];
}

if (!Array.prototype.myAt) {
  Object.defineProperty(Array.prototype, 'myAt', { value: myAt }); // not enumerable
}
console.log(['Naruto', 'Sasuke', 'Sakura'].myAt(-1));
```

```output
Sakura
```

## Trap

Adding your own invented methods to built-in prototypes. A polyfill copies the standard exactly. Anything else can break when the language adds the same name.

## Follow-ups

### Write a polyfill for `map`.

Loop over the array, call the callback with the value, the index and the array, and push the result. Extra point: skip the holes of a sparse array.

### Why `Object.defineProperty` and not a simple assignment?

An assigned method is enumerable, so it would show up in every `for...in` loop over an array.
