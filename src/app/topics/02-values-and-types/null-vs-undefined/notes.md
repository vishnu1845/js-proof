## Definition

Both mean "no value", but they come from different places. **`undefined`** is what JavaScript gives you when a value is missing: a variable with no value yet, a property that doesn't exist, a function that returns nothing. **`null`** is a value **you** set on purpose to say "empty". They are loosely equal (`null == undefined`) but not strictly equal.

## Example

```js run
let ninja;
const hero = { name: 'Itachi' };
function doNothing() {}

console.log(ninja); // declared, no value yet
console.log(hero.age); // property doesn't exist
console.log(doNothing()); // no return value

let selected = null; // "nothing selected", on purpose
console.log(selected);
```

```output
undefined
undefined
undefined
null
```

## How it works

A good rule: let JavaScript produce `undefined`, and use `null` yourself when you want to clear something or say "known to be empty". Many APIs follow it too: `document.querySelector()` returns `null` when nothing matches.

The two behave differently in a few places that matter every day:

```js run
console.log(null == undefined, null === undefined);
console.log(typeof undefined, typeof null);

const greet = (name = 'stranger') => `Hi, ${name}`;
console.log(greet(undefined)); // the default kicks in
console.log(greet(null)); // null is a real value: no default

console.log(JSON.stringify({ a: undefined, b: null }));
```

```output
true false
undefined object
Hi, stranger
Hi, null
{"b":null}
```

To handle both at once, use `??` (falls back on `null` or `undefined` only) or `?.` (stops at either). `== null` is the one place where loose equality is common, because it means "`null` or `undefined`":

```js run
const settings = { volume: 0, theme: null };

console.log(settings.volume ?? 50); // 0 is kept: ?? only skips null/undefined
console.log(settings.volume || 50); // || also skips 0: a bug here
console.log(settings.theme ?? 'dark');
console.log(settings.sound?.level);
```

```output
0
50
dark
undefined
```

## Key points

- **`undefined`:** "no value yet" from JavaScript (missing variables, properties, return values, arguments).
- **`null`:** "empty" set by you or by an API.
- **`null == undefined` is `true`, `===` is `false`.** `value == null` checks for both.
- **Default parameters** only replace `undefined`, never `null`.
- **`JSON.stringify`** drops `undefined` properties but keeps `null`.
- **`??` vs `||`:** `??` keeps `0`, `''` and `false`; `||` replaces them too.
- **Strange but true:** `null >= 0` is `true` while `null == 0` is `false`; comparisons and `==` follow different rules (Topic 05).

## Remember

- `undefined` = missing, from JavaScript. `null` = empty, on purpose.
- Use `??` and `?.` to handle both; default parameters only catch `undefined`.
