## Remember

JavaScript has **seven primitive** types, copied by value. Everything else is an **object**, copied by reference.

## Answer

The seven are string, number, bigint, boolean, undefined, null and symbol. Arrays, functions and dates are all objects. Primitives can't be changed, objects can. Two objects are equal only if they are the same object, even when they look the same.

## Add this

- `typeof null` is `'object'`. It is an old bug that can't be fixed without breaking websites.
- To check for an array use `Array.isArray(value)`, because `typeof []` is `'object'`.

## Proof

```js run
console.log(typeof null, typeof [], typeof (() => {}));
console.log('a' === 'a', [] === []);

const name = 'naruto';
name.toUpperCase(); // makes a new string, the old one stays
console.log(name);
```

```output
object object function
true false
naruto
```

## Trap

Counting `function` or `array` as a type of its own. `typeof` returns `'function'`, but a function is an object that can be called.

## Follow-ups

### If a string is a primitive, how can it have methods?

For the moment of the call, JavaScript treats it like a `String` object and finds the method on `String.prototype`. The primitive itself has no properties.

### When do you need bigint?

For whole numbers above `Number.MAX_SAFE_INTEGER`, about 9 quadrillion, for example long database ids.
