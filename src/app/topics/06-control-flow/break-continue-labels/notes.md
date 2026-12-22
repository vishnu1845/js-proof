## Definition

**`break`** ends the nearest loop (or `switch`) immediately. **`continue`** skips the rest of the current round and goes on with the next one. A **label** (`name:` before a loop) lets `break name` or `continue name` target an **outer** loop instead of the nearest one.

## Example

```js run
const scores = [72, -1, 88, 95, 40];

for (const score of scores) {
  if (score < 0) continue; // skip bad data
  if (score > 90) {
    console.log('found a top score:', score);
    break; // stop searching
  }
  console.log('checked', score);
}
```

```output
checked 72
checked 88
found a top score: 95
```

## How it works

`break` is how you **exit early** once the answer is known: no need to check the remaining items. `continue` keeps the main logic unindented by skipping unwanted items at the top of the loop body.

With **nested loops**, a plain `break` only leaves the inner loop. A label names the loop to leave:

```js run
const grid = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

search: for (let row = 0; row < grid.length; row++) {
  for (let col = 0; col < grid[row].length; col++) {
    if (grid[row][col] === 5) {
      console.log('found 5 at', row, col);
      break search; // leaves both loops
    }
  }
}
console.log('done');
```

```output
found 5 at 1 1
done
```

Labels are rare in everyday code; often a small function with `return` reads better than a labelled `break`.

Where they don't work: **`forEach` and other array callbacks.** `break` and `continue` there are a `SyntaxError` (they're not inside a loop), and `return` only ends the current callback. To stop early, use a `for...of` loop, or `some`, `every`, `find` and `findIndex`, which stop by themselves (lesson 7).

## Key points

- **`break`** leaves the nearest loop or `switch`.
- **`continue`** jumps to the next round.
- **Labels** let `break`/`continue` target an outer loop.
- **A function with `return`** is often clearer than labels.
- **`forEach` can't be stopped;** use `for...of`, `some` or `find`.

## Remember

- `break` = stop the loop; `continue` = skip to the next round.
- Need to stop early? Don't use `forEach`.
