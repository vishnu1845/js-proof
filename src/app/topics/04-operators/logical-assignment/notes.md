## Definition

The **logical assignment operators** (ES2021) combine a logical operator with `=`: `a ||= b` assigns `b` only if `a` is [[falsy|falsy]], `a &&= b` only if `a` is [[truthy|truthy]], and `a ??= b` only if `a` is `null` or `undefined`. If the condition isn't met, **nothing is assigned at all**, and the right side isn't even evaluated.

## Example

```js run
const ninja = { name: 'Rock Lee', jutsu: '', chakra: 0 };

ninja.jutsu ||= 'Taijutsu'; // '' is falsy: assigned
ninja.chakra ??= 100; // 0 isn't missing: kept
ninja.rank ??= 'Genin'; // missing: assigned
ninja.name &&= ninja.name.toUpperCase(); // truthy: replaced

console.log(ninja);
```

```output
{name: 'ROCK LEE', jutsu: 'Taijutsu', chakra: 0, rank: 'Genin'}
```

## How it works

They are short for:

| Operator  | Means          | Not the same as |
| --------- | -------------- | --------------- |
| `a        |                | = b`            | `a  |     | (a = b)` | `a = a |     | b`  |
| `a &&= b` | `a && (a = b)` | `a = a && b`    |
| `a ??= b` | `a ?? (a = b)` | `a = a ?? b`    |

The difference from `a = a || b` is that the assignment is **skipped** when it isn't needed. Usually that's invisible, but it matters for setters, read-only properties and frozen objects, and it means expensive right-hand sides run only when needed:

```js run
let created = 0;
const makeCache = () => {
  created++;
  return new Map();
};

const app = {};
app.cache ??= makeCache(); // missing: makeCache runs
app.cache ??= makeCache(); // already there: makeCache doesn't run
console.log(created);
```

```output
1
```

Typical uses:

- **`??=` for defaults** that must keep `0`, `''` and `false`: `options.retries ??= 3`.
- **`||=` for "fill in if empty"**, when every falsy value should be replaced.
- **`&&=` to update only if present:** `user.email &&= user.email.trim()`.
- **Lazy creation:** `this.items ??= []` before pushing.

## Key points

- **`||=`, `&&=`, `??=`** (ES2021) assign only when needed.
- **`??=`** fills `null`/`undefined` only; best for defaults.
- **No assignment and no right-side evaluation** when the condition fails.
- **`a ||= b` is `a || (a = b)`,** not `a = a || b`.
- **Great for lazy initialisation:** `obj.list ??= []`.

## Remember

- `x ??= value`: "set it if it's missing".
- The right side only runs when the assignment happens.
