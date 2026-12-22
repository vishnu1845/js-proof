## Definition

The **nullish coalescing operator** `a ?? b` (ES2020) returns `b` only when `a` is **`null` or `undefined`**; for every other value, including `0`, `''`, `false` and `NaN`, it returns `a`. It's the right tool for default values when those "[[falsy|falsy]] but valid" values must be kept.

## Example

```js run
const settings = { volume: 0, nickname: '', theme: null };

console.log(settings.volume || 50, settings.volume ?? 50);
console.log([settings.nickname || 'Anonymous', settings.nickname ?? 'Anonymous']);
console.log(settings.theme ?? 'dark', settings.missing ?? 'default');
```

```output
50 0
['Anonymous', '']
dark default
```

## How it works

`||` asks "is it falsy?", while `??` asks "is it missing?" (`null` or `undefined`). A volume of `0`, an empty search box or a `false` setting are real choices, and `||` would throw them away.

`??` [[short-circuit|short-circuits]] like `||`: the right side only runs when it's needed.

It pairs well with **optional chaining** (`?.`, also ES2020), which gives `undefined` instead of throwing when something in a path is missing:

```js run
const ninja = { name: 'Shino', stats: { speed: 0 } };

console.log(ninja.stats?.speed ?? 'unknown'); // 0 is kept
console.log(ninja.team?.name ?? 'no team'); // team is missing
```

```output
0
no team
```

One syntax rule: `??` can't be mixed with `||` or `&&` without parentheses, because the intended order would be unclear. `a || b ?? c` is a `SyntaxError`; write `(a || b) ?? c` or `a || (b ?? c)`.

## Key points

- **`a ?? b` falls back only for `null` and `undefined`.**
- **`0`, `''`, `false` and `NaN` are kept,** unlike with `||`.
- **Use `??` for defaults; use `||` only when every falsy value should be replaced.**
- **Short-circuits:** `b` runs only when needed.
- **Pairs with `?.`:** `obj?.a?.b ?? fallback`.
- **Can't mix with `||`/`&&` without parentheses.**

## Remember

- `??` means "if missing"; `||` means "if falsy".
- Defaults for numbers, strings and booleans almost always want `??`.
