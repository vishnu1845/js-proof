## Definition

**Optional chaining** (ES2020) reads deep properties safely: `a?.b` gives `undefined` instead of throwing when `a` is `null` or `undefined`. It comes in three forms: `obj?.prop`, `obj?.[expression]` and `fn?.(args)`. When the part before `?.` is nullish, the **whole rest of the chain** is skipped (short-circuited).

## Example

```js run
const ninja = {
  name: 'Choji',
  team: { leader: { name: 'Asuma' } },
  attack() {
    return 'Expansion Jutsu';
  },
};
const rookie = { name: 'Konohamaru' };

console.log(ninja.team?.leader?.name, rookie.team?.leader?.name);
console.log(ninja.attack?.(), rookie.attack?.());
console.log(rookie.team?.members[0].name); // skipped entirely: no TypeError
console.log(rookie.team?.leader?.name ?? 'no leader');
```

```output
Asuma undefined
Expansion Jutsu undefined
undefined
no leader
```

## How it works

`?.` checks **only the value right before it**: if that's `null` or `undefined`, the expression stops and gives `undefined`; otherwise it continues like a normal `.`. Short-circuiting covers the **whole chain** after it, so in `rookie.team?.members[0].name` the `[0].name` part never runs.

What it does **not** do:

- It doesn't catch other errors: `ninja.name?.toFixed()` still throws, because `toFixed` isn't a function on a string. `fn?.()` only checks that `fn` isn't nullish, not that it's callable.
- It doesn't treat other [[falsy|falsy]] values as missing: `0?.toFixed(1)` works normally.
- It can't be **assigned to**: `obj?.prop = 1` is a `SyntaxError`.
- It doesn't help with the **first** name if that variable doesn't exist at all (`unknownVariable?.x` is still a `ReferenceError`).

**Pair it with `??`** (Topic 04) to give a default: `user?.settings?.theme ?? 'dark'`.

**Don't overuse it.** Use `?.` where a value is **expected to sometimes be missing** (optional API fields, optional [[callback|callbacks]], DOM elements that may not exist). Sprinkling it everywhere hides real bugs: if `order.customer` should always exist, a `TypeError` that points straight at the problem is better than an `undefined` that shows up far away.

## Key points

- **`a?.b`, `a?.[key]`, `fn?.()`** stop with `undefined` if the left side is `null`/`undefined`.
- **Short-circuits the rest of the chain.**
- **Only nullish values stop it;** other errors still throw.
- **Can't be used on the left of `=`.**
- **Combine with `??`** for defaults.
- **Use it for genuinely optional data,** not to hide bugs.

## Remember

- `?.` = "stop here if this is null or undefined".
- `obj?.a?.b ?? fallback` is the safe deep read.
