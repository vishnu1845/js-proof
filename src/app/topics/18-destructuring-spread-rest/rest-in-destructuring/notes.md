## Definition

**Rest** `...name` in a [[destructuring|destructuring]] pattern **collects everything not already taken** into a new array or object. In array patterns (ES2015) it gathers the remaining items: `const [first, ...others] = list`. In object patterns (ES2018) it gathers the remaining **own [[enumerable|enumerable]]** properties: `const { password, ...safeUser } = user`. The rest element must be **last** in the pattern.

## Example

```js run
const tournament = ['Goku', 'Piccolo', 'Krillin', 'Tien'];
const [winner, runnerUp, ...others] = tournament;

const user = { name: 'Bulma', email: 'bulma@capsule.corp', password: 'secret', token: 'abc' };
const { password, token, ...publicUser } = user; // drop two keys without mutating

console.log(winner, runnerUp, others);
console.log(publicUser);
```

```output
Goku Piccolo ['Krillin', 'Tien']
{name: 'Bulma', email: 'bulma@capsule.corp'}
```

## How it works

Rest is the opposite of spread: spread **expands** a value; rest **collects** values into one. The same rules as rest **parameters** (Topic 09) apply: it's always a real array (or plain object), and it's always the last element.

Rules for rest in patterns:

- **Must be last, with no trailing comma:** `[...a, b]` and `{ ...a, b }` are `SyntaxError`s.
- **Always a new array or object,** even if nothing is left (`[]` or `{}`).
- **Array rest works on any iterable:** `const [first, ...rest] = 'Kame'` gives `['a', 'm', 'e']`.
- **Object rest copies own enumerable properties only:** inherited properties are skipped, and the result is a **plain object** (no prototype).
- **Shallow:** nested objects in the rest are shared with the original (Topic 17).
- **Can't have a default:** `...rest = []` is a `SyntaxError` (and isn't needed).

Object rest is the cleanest **immutable "omit"**: it removes keys from a copy without touching the original. Linters usually allow the unused names (`password`, `token`) when a rest sibling exists (`ignoreRestSiblings`).

Rest also nests: `const [first, ...[second, third]] = list` works, though it's rarely clearer than a plain pattern.

## Key points

- **`[first, ...rest]`** collects remaining items into a new array (ES2015).
- **`{ a, ...rest }`** collects remaining own enumerable properties (ES2018).
- **Rest must be last;** no trailing comma, no default.
- **Always a new, shallow** array or plain object.
- **Object rest = immutable omit:** `const { secret, ...safe } = obj`.

## Remember

- Spread expands, rest collects. Same `...`, opposite jobs.
- `const { unwanted, ...wanted } = obj` drops keys without mutating.
