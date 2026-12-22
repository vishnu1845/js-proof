## Definition

**Array destructuring** (ES2015) unpacks values **by position** into variables: `const [first, second] = list`. You can **skip** positions with empty commas, give **defaults** with `=`, and collect the rest with `...rest`. It works on **any iterable**, not just arrays: strings, Sets, Maps, generators.

## Example

```js run
const fighters = ['Goku', 'Vegeta', 'Piccolo', 'Gohan', 'Krillin'];

const [hero, rival] = fighters;
const [, , third] = fighters; // skip two
const [leader, ...others] = fighters; // rest (lesson 6)
const [a, b, c, d, e, f = 'Yamcha'] = fighters; // f has no value → default

console.log(hero, rival, third);
console.log(leader, others.length, f);
```

```output
Goku Vegeta Piccolo
Goku 4 Yamcha
```

## How it works

Array destructuring asks the value for its **iterator** and takes items one by one, so anything iterable can be destructured:

```js run
const [first, second] = 'Kame'; // strings iterate by character
const [onlyOne] = new Set(['Shenron', 'Shenron']);
const [[key, value]] = new Map([['power', 9001]]); // a Map yields [key, value] pairs

console.log(first, second, onlyOne, key, value);
```

```output
K a Shenron power 9001
```

**Defaults apply only for `undefined`**, not for `null`, `0` or `''`:

```js run
const [x = 'default', y = 'default', z = 'default'] = [undefined, null, 0];
console.log(x, y, z);
```

```output
default null 0
```

More rules:

- **Defaults are evaluated lazily**, only when needed, and can use earlier variables: `const [w, h = w] = [10]` gives `h` = `10`.
- **Missing items** are just `undefined` (no error): `const [a, b] = [1]`.
- **Non-iterables throw:** `const [a] = {}` and `const [a] = null` are `TypeError`s.
- **Assigning to existing variables** works without `let`/`const`: `[a, b] = [b, a]` (lesson 7).
- **Functions returning arrays** are a natural fit: `const [value, setValue] = useState()` in React, or `const [count, error] = parse(text)`.

## Key points

- **Unpack by position:** `const [a, b] = arr`.
- **Skip with commas:** `const [, second] = arr`.
- **Defaults only replace `undefined`.**
- **Works on any iterable:** strings, Sets, Maps, generators.
- **Non-iterables (`{}`, `null`) throw** a `TypeError`.

## Remember

- Arrays destructure by position; objects by name (lesson 2).
- A default kicks in for `undefined` only.
