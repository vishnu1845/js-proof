## Definition

`&&` (AND), `||` (OR) and `!` (NOT) are the **logical operators**. `!` always returns a boolean. But `&&` and `||` return **one of their operands**, not necessarily `true` or `false`: `a || b` gives `a` if it's [[truthy]], otherwise `b`; `a && b` gives `a` if it's [[falsy]], otherwise `b`. Both **short-circuit**: they don't evaluate the right side if the left side already decides.

## Example

```js run
console.log(['Naruto' || 'Guest', '' || 'Guest', 0 || null]);
console.log(['Naruto' && 'ready', '' && 'ready', 1 && 2 && 3]);
console.log([!'Naruto', !0, !!'text', !!'']);
```

```output
['Naruto', 'Guest', null]
['ready', '', 3]
[false, true, true, false]
```

## How it works

Read them as questions:

- `a || b`: "Is `a` truthy? Then give `a`. Otherwise give `b`." It returns the **first truthy** value (or the last value if none is truthy).
- `a && b`: "Is `a` falsy? Then give `a`. Otherwise give `b`." It returns the **first falsy** value (or the last value if all are truthy).

In an `if`, the result is then tested for truthiness, so it behaves like normal logic. Outside an `if`, the operand itself comes back, and that's useful:

- **Defaults:** `const name = input || 'Guest'`. Careful: `0`, `''` and `false` are falsy, so they get replaced too. Use `??` when they're valid values (next lesson).
- **Guards:** `user && user.name` reads `name` only when `user` exists (today, `user?.name` is clearer).
- **Conditional calls:** `isReady && start()` calls `start` only if `isReady` is truthy.

**Short-circuiting** means the right side may never run:

```js run
function heavy() {
  console.log('heavy() ran');
  return true;
}

console.log(true || heavy()); // decided by the left side: heavy never runs
console.log(false && heavy());
console.log(false || heavy());
```

```output
true
false
heavy() ran
true
```

`!` converts to a boolean and flips it; `!!value` converts to a boolean without flipping (the same as `Boolean(value)`).

## Key points

- **`||` returns the first truthy operand** (or the last one).
- **`&&` returns the first falsy operand** (or the last one).
- **`!` always returns a boolean;** `!!x` is `Boolean(x)`.
- **Short-circuit:** the right side runs only if needed.
- **`||` for defaults replaces `0`, `''` and `false` too.**
- **`&&` precedes `||`:** `a || b && c` is `a || (b && c)`.

## Remember

- `||` and `&&` return values, not just `true`/`false`.
- `||` picks the first truthy value; `&&` stops at the first falsy one.
