## Definition

`typeof value` returns a string naming the value's type: `'string'`, `'number'`, `'bigint'`, `'boolean'`, `'undefined'`, `'symbol'`, `'function'` or `'object'`. It has two famous quirks: `typeof null` is `'object'` (a bug kept for compatibility), and functions get their own answer, `'function'`, even though they are objects.

## Example

```js run
console.log(typeof 'Goku', typeof 42, typeof true);
console.log(typeof null); // quirk 1
console.log(typeof function () {}); // quirk 2
console.log(typeof []); // arrays are objects
console.log(typeof NaN); // "Not a Number" is a number
```

```output
string number boolean
object
function
object
number
```

## How it works

`typeof` only knows eight answers, so many different things share `'object'`: arrays, dates, `null`, maps, plain objects. To tell them apart, use a more specific check:

```js run
const things = [null, [1, 2], new Date(0), { a: 1 }];

for (const thing of things) {
  console.log(
    thing === null
      ? 'null'
      : Array.isArray(thing)
        ? 'array'
        : thing instanceof Date
          ? 'date'
          : typeof thing,
  );
}
```

```output
null
array
date
object
```

`typeof` is also safe on a name that was never declared: it returns `'undefined'` instead of throwing. That's how old code checked for features:

```js run
console.log(typeof notDeclaredAnywhere);
console.log(typeof document === 'undefined' ? 'no page here' : 'in a page');
```

```output
undefined
no page here
```

The one exception: a `let` or `const` used before its declaration line (the temporal dead zone, Topic 03) throws even inside `typeof`.

## Key points

- **Eight results:** `string`, `number`, `bigint`, `boolean`, `undefined`, `symbol`, `function`, `object`.
- **Quirk 1:** `typeof null === 'object'`. Test with `value === null`.
- **Quirk 2:** functions are objects, but `typeof` says `'function'`, which is handy for "can I call this?".
- **Arrays:** `typeof [] === 'object'`; use `Array.isArray(value)`.
- **`NaN` is a `number`;** check it with `Number.isNaN(value)`.
- **Precise type name:** `Object.prototype.toString.call(value)` gives `'[object Array]'`, `'[object Date]'`, `'[object Null]'`…

## Remember

- `typeof null` is `'object'` and `typeof function` is `'function'`: the two quirks.
- For arrays, `null` and dates, use `Array.isArray`, `=== null` and `instanceof Date`.
