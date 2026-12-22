## Definition

`if (condition) { ... }` runs a block only when the condition is **[[truthy]]**. `else` gives the block to run otherwise, and `else if` chains more conditions, checked **top to bottom**: the first one that matches wins, and the rest are skipped.

## Example

```js run
function describePower(level) {
  if (level > 9000) {
    return 'Over 9000!';
  } else if (level > 1000) {
    return 'Strong';
  } else if (level > 0) {
    return 'Training needed';
  } else {
    return 'No power';
  }
}

console.log([describePower(9001), describePower(5000), describePower(1), describePower(0)]);
```

```output
['Over 9000!', 'Strong', 'Training needed', 'No power']
```

## How it works

The condition doesn't have to be a boolean: it's converted with the truthy/falsy rules (Topic 05). Only eight values are [[falsy]] (`false`, `0`, `-0`, `0n`, `''`, `null`, `undefined`, `NaN`); everything else, including `'0'`, `'false'`, `[]` and `{}`, runs the `if` block.

**Order matters in an `else if` chain.** Put the most specific conditions first: if `level > 0` came first above, every positive level would stop there.

Style rules that prevent bugs:

- **Always use braces**, even for one line. Without them, only the next statement belongs to the `if`, and adding a second line later silently runs it every time.
- **Compare with `===`.** `if (x = 5)` assigns and is always truthy.
- **Be explicit when falsy values are valid:** `if (count)` skips `0`; write `if (count !== undefined)` or `if (count != null)` if `0` should count.
- **Prefer flat code to deep nesting:** combine conditions with `&&`/`||`, or return early (lesson 6).

For choosing between two **values**, a ternary (`cond ? a : b`) is shorter; for choosing between **actions**, use `if`.

## Key points

- **`if` runs its block when the condition is truthy.**
- **`else if` chains are checked in order;** the first match wins.
- **Truthy/falsy rules apply:** `'0'` and `[]` are truthy; `0` and `''` are not.
- **Always use braces** and `===`.
- **Specific conditions first** in a chain.
- **Ternary for values, `if` for actions.**

## Remember

- The first matching branch runs, and only that one.
- `if (value)` means "if truthy", which skips `0` and `''`.
