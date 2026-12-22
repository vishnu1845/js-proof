## Definition

A **primitive** is a simple value that is not an object. JavaScript has exactly **seven** primitive types: `string`, `number`, `bigint`, `boolean`, `undefined`, `null` and `symbol`. Everything else (arrays, functions, dates, plain objects) is an **object**. Primitives are **immutable**: you can't change a primitive value, only replace it with another one.

## Example

One value of each primitive type, and the type `typeof` reports for it:

```js run
console.log(typeof 'Naruto'); // string
console.log(typeof 42); // number
console.log(typeof 10n); // bigint
console.log(typeof true); // boolean
console.log(typeof undefined); // undefined
console.log(typeof Symbol('id')); // symbol
console.log(typeof null); // null... but typeof says 'object'
```

```output
string
number
bigint
boolean
undefined
symbol
object
```

## How it works

| Type        | What it holds                                         | Examples                                     |
| ----------- | ----------------------------------------------------- | -------------------------------------------- |
| `string`    | Text                                                  | `'Goku'`, `"Hi"`, `` `Hi ${name}` ``         |
| `number`    | Whole numbers and decimals, plus `NaN` and `Infinity` | `42`, `3.14`, `-0`, `NaN`                    |
| `bigint`    | Whole numbers of any size (ES2020)                    | `9007199254740993n`                          |
| `boolean`   | Yes or no                                             | `true`, `false`                              |
| `undefined` | "No value yet"                                        | a variable with no value, a missing property |
| `null`      | "No value, on purpose"                                | `null`                                       |
| `symbol`    | A unique key (ES2015)                                 | `Symbol('id')`                               |

`typeof null` says `'object'`. That's a bug from the very first version of JavaScript, kept forever because fixing it would break old sites. `null` is a primitive.

**Immutable** means a primitive value itself never changes. String methods return **new** strings, and writing to a character does nothing. In this module ([[strict-mode|strict mode]]), it even throws:

```js run
let hero = 'naruto';

try {
  hero[0] = 'N';
} catch (error) {
  console.log(error.name);
}
console.log(hero.toUpperCase()); // a new string
console.log(hero); // unchanged
```

```output
TypeError
NARUTO
naruto
```

The variable can still point at a different value: `hero = 'Naruto'` replaces it. That's reassigning the variable, not changing the string.

## Key points

- **Seven primitives:** string, number, [[bigint|bigint]], boolean, undefined, null, [[symbol|symbol]]. Everything else is an object.
- **Immutable:** methods like `toUpperCase()` and `slice()` return new values; the original stays as it was.
- **`typeof null === 'object'`** is a historical bug; check for `null` with `value === null`.
- **One number type:** integers and decimals are both `number` (64-bit floating point). `bigint` is for whole numbers past 2⁵³.
- **Myth:** "primitives live on the stack, objects on the heap". The spec doesn't say that, and engines keep strings and BigInts on the heap too. What matters is in the next lesson: primitives are copied, objects are shared.

## Remember

- 7 primitives: string, number, bigint, boolean, undefined, null, symbol.
- Primitives never change; operations on them return new values.
