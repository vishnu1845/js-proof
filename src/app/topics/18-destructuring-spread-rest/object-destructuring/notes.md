## Definition

**Object [[destructuring|destructuring]]** (ES2015) unpacks properties **by name**: `const { name, power } = hero`. Use `:` to **rename** (`{ name: heroName }`), `=` for a **default** (`{ rank = 'genin' }`), or both (`{ rank: level = 'genin' }`). Property order doesn't matter, and missing properties are `undefined` unless a default is given.

## Example

```js run
const hero = { name: 'Vegeta', power: 18000, planet: 'Vegeta', rival: null };

const { name, power } = hero;
const { planet: home } = hero; // rename: the variable is home
const { title = 'Prince', rival = 'Goku' } = hero; // title is missing; rival is null
const { power: level = 0 } = hero; // rename + default

console.log(name, power, home);
console.log(title, rival, level);
```

```output
Vegeta 18000 Vegeta
Prince null 18000
```

## How it works

Read `{ planet: home }` as "take `planet`, put it in `home`". The **left** side of `:` is the property name; the **right** side is the target variable. That's the reverse of an object literal, which trips people up.

Rules that matter:

- **Defaults only replace `undefined`.** `rival` was `null`, so it stayed `null`. If `null` should also mean "missing", use `??` after destructuring.
- **Inherited properties are read too:** `const { toString } = {}` finds `Object.prototype.toString`.
- **Primitives are boxed:** `const { length } = 'Saiyan'` gives `6`.
- **`null` and `undefined` throw:** `const { a } = null` is a `TypeError`. Guard with a default (`= {}`, lesson 4) or `?? {}`.
- **Computed names:** `const { [field]: value } = obj` destructures a dynamic key.

**Assigning to existing variables** needs parentheses, because a line starting with `{` is read as a block:

```js run
let name = 'nobody';
let power = 0;

({ name, power } = { name: 'Trunks', power: 7000 }); // ( ) makes it an expression

console.log(name, power);
```

```output
Trunks 7000
```

## Key points

- **By name:** `const { a, b } = obj`; order doesn't matter.
- **Rename:** `{ prop: variable }`; **default:** `{ prop = value }`; both: `{ prop: variable = value }`.
- **Defaults only for `undefined`**, not `null`.
- **Destructuring `null`/`undefined` throws.**
- **Existing variables:** wrap in parentheses: `({ a } = obj);`.

## Remember

- In `{ from: to }`, the left is the property, the right is your variable.
- Missing or `undefined` → default; `null` stays `null`.
