## Definition

Destructuring and spread combine into a set of everyday one-liners: **swapping** two variables without a temporary (`[a, b] = [b, a]`), **returning several values** from a function, **looping** over `Object.entries`, **conditional** properties and items, and pulling **regex groups** out of a match. They're short, but each has a trap worth knowing.

## Example

```js run
let attacker = 'Goku';
let defender = 'Frieza';
[attacker, defender] = [defender, attacker]; // swap, no temp variable
console.log(attacker, defender);

const scores = { Goku: 9, Vegeta: 8 };
for (const [name, score] of Object.entries(scores)) {
  console.log(`${name}: ${score}`);
}

const [, year, month] = /(\d{4})-(\d{2})/.exec('Arc started 2026-05');
console.log(year, month);
```

```output
Frieza Goku
Goku: 9
Vegeta: 8
2026 05
```

## How it works

**Swap:** the right side builds a temporary array `[defender, attacker]` first, then the pattern assigns it. It also swaps array items in place: `[list[i], list[j]] = [list[j], list[i]]`.

**The semicolon trap.** A line that starts with `[` continues the previous line if that line has no semicolon. In a style without semicolons this:

```text
let a = 1
let b = 2
[a, b] = [b, a]
```

is read as `let b = 2[a, b] = [b, a]`, which throws. Put a semicolon at the end of the previous line, or before the `[` (`;[a, b] = [b, a]`). Prettier adds the leading one for you.

More tricks:

- **Several return values:** return an array for positional results (`const [value, error] = tryParse(text)`) or an object when there are more than two or the order isn't obvious (`const { min, max } = range(nums)`).
- **Conditional object properties:** `{ ...base, ...(isAdmin && { role: 'admin' }) }`; spreading `false` adds nothing.
- **Conditional array items:** `[...base, ...(isAdmin ? ['admin'] : [])]`; arrays need an iterable, so use `[]` instead of `false`.
- **De-duplicate:** `[...new Set(list)]`.
- **Copy with changes:** `{ ...user, name: 'Gohan' }`, `[...list, newItem]`.
- **Ignore what you don't need:** holes in array patterns (`const [, second] = …`), rest siblings in object patterns.

## Key points

- **Swap:** `[a, b] = [b, a]`; works for array slots too.
- **No semicolons? Start the line with `;`** before `[` (or `(`).
- **Return arrays** for 2 ordered values, **objects** for more.
- **`...(cond && { key })`** in objects, **`...(cond ? [x] : [])`** in arrays.
- **`for (const [key, value] of Object.entries(obj))`** for clean object loops.

## Remember

- Swapping needs no temp variable, but watch the line before it.
- Conditional spread: `false` is fine in objects, not in arrays.
