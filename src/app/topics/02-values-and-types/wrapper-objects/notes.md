## Definition

Primitives aren't objects, yet `'naruto'.toUpperCase()` works. That's because when you use a property or method on a [[primitive|primitive]], JavaScript briefly wraps it in a **wrapper object** (`String`, `Number`, `Boolean`, `BigInt` or `Symbol`), calls the method, and throws the wrapper away. `null` and `undefined` have no wrappers, so they have no properties at all.

## Example

```js run
const name = 'naruto';

console.log(name.length);
console.log(name.toUpperCase());
console.log((3.14159).toFixed(2));
console.log(typeof name); // still a primitive
```

```output
6
NARUTO
3.14
string
```

## How it works

Methods live on `String.prototype`, `Number.prototype` and the rest. When you write `name.toUpperCase()`, the engine creates a temporary `String` wrapper around `name`, finds `toUpperCase` on its prototype, runs it, and discards the wrapper. (Real engines skip the actual object, but the result is the same.)

Because the wrapper is thrown away at once, a property you put on a primitive disappears. In a classic script it's silently lost:

```js run script
var hero = 'naruto';
hero.rank = 'Hokage';
console.log(hero.rank);
```

```output
undefined
```

In strict code (every module), the same line throws a `TypeError` instead:

```js run
const hero = 'naruto';

try {
  hero.rank = 'Hokage';
} catch (error) {
  console.log(error.name);
}
```

```output
TypeError
```

You can create a wrapper yourself with `new`, but don't. It's an object, not a primitive, which breaks `typeof`, `===` and even `if`:

```js run
const wrapped = new String('Goku');
const flag = new Boolean(false);

console.log(wrapped, typeof wrapped);
console.log(wrapped === 'Goku');
console.log(flag ? 'truthy!' : 'falsy');
```

```output
String {'Goku'} object
false
truthy!
```

Without `new`, the same functions are useful converters: `String(42)` gives `'42'`, `Number('5')` gives `5`, `Boolean('')` gives `false`.

## Key points

- **Auto-wrapping:** using a method on a primitive borrows it from `String.prototype`, `Number.prototype`, etc.
- **The wrapper is temporary,** so properties assigned to a primitive are lost (or throw in [[strict-mode|strict mode]]).
- **`null` and `undefined` have no wrapper:** `null.length` throws a `TypeError`.
- **Never `new String`, `new Number`, `new Boolean`:** you get an object; `new Boolean(false)` is even truthy.
- **`String(x)`, `Number(x)`, `Boolean(x)` without `new`** are the right way to convert.
- **Number literals need care:** `3.toFixed(2)` is a syntax error; write `(3).toFixed(2)` or `3..toFixed(2)`.

## Remember

- Primitives borrow methods from temporary wrapper objects.
- Use `String()` / `Number()` / `Boolean()` to convert, never with `new`.
