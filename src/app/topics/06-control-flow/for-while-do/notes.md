## Definition

Loops repeat a block of code. **`for (start; condition; step)`** is for counting: it runs `start` once, then repeats "check `condition`, run the body, run `step`". **`while (condition)`** repeats as long as the condition is [[truthy|truthy]], checking it **before** each round. **`do { } while (condition)`** checks **after**, so its body always runs at least once.

## Example

```js run
for (let i = 1; i <= 3; i++) {
  console.log('for', i);
}

let chakra = 25;
while (chakra >= 10) {
  chakra -= 10; // each clone costs 10
}
console.log('while: chakra left', chakra);

let tries = 0;
do {
  tries++;
} while (tries < 0); // false straight away, but the body ran once
console.log('do...while: tries', tries);
```

```output
for 1
for 2
for 3
while: chakra left 5
do...while: tries 1
```

## How it works

**`for`** keeps the counter, the stop condition and the step in one line, which makes it ideal when you know how many rounds you need or need the index. With `let`, each round gets a **fresh** copy of `i` (Topic 11), so callbacks created in the loop see their own value.

**`while`** fits when you don't know the number of rounds: read until there's no more data, retry until it works, move until you hit a wall.

**`do...while`** fits "do it once, then maybe again": ask for input, then repeat if it was invalid.

**Off-by-one errors** are the classic loop bug. For an array of `length` items, indexes go from `0` to `length - 1`:

- `for (let i = 0; i < arr.length; i++)` ✓ visits every item;
- `i <= arr.length` goes one too far (`arr[arr.length]` is `undefined`);
- starting at `1` skips the first item.

**Infinite loops** happen when the condition never becomes false: forgetting `i++`, or changing the wrong variable. The page freezes (Topic 32). Every `while` needs something in its body that moves it towards the end.

## Key points

- **`for`** when you count or need the index.
- **`while`** when the number of rounds is unknown; it may run zero times.
- **`do...while`** runs at least once.
- **`let` in a `for` header** gives each round its own variable.
- **Array indexes run `0` to `length - 1`:** use `i < arr.length`.
- **Make sure the condition can become false.**

## Remember

- `for` counts, `while` waits for a condition, `do...while` always runs once.
- Loop over arrays with `i < length`, never `<=`.
