## Definition

A **guard clause** is an `if` at the top of a function that handles a special or invalid case and **returns early**. Once the guards have run, the rest of the function can assume the input is fine, so the main logic stays flat instead of nested several levels deep.

## Example

The same rules, nested and with guards:

```js run
// nested: the main logic is three levels deep
function canEnterNested(ninja) {
  if (ninja) {
    if (ninja.rank !== 'genin') {
      if (ninja.chakra >= 50) {
        return 'Enter the Forest of Death';
      } else {
        return 'Not enough chakra';
      }
    } else {
      return 'Rank too low';
    }
  } else {
    return 'No ninja';
  }
}

// guard clauses: special cases first, then the happy path
function canEnter(ninja) {
  if (!ninja) return 'No ninja';
  if (ninja.rank === 'genin') return 'Rank too low';
  if (ninja.chakra < 50) return 'Not enough chakra';
  return 'Enter the Forest of Death';
}

const anko = { rank: 'jonin', chakra: 80 };
console.log(canEnterNested(anko) === canEnter(anko), canEnter(anko));
console.log(canEnter({ rank: 'genin', chakra: 90 }));
```

```output
true Enter the Forest of Death
Rank too low
```

## How it works

Each guard deals with one case and leaves. Reading top to bottom, you collect the rules in order, and the last line is the normal result. There's no `else` to match up, and adding a new rule means adding one line, not another level.

Good habits around guards:

- **Validate inputs first,** then do the work.
- **Return (or throw) in the guard,** so nothing after it runs for that case.
- **One reason per guard,** so each line is easy to read and test.
- **Throw for programmer errors** (wrong types, missing required arguments), and return a value for expected cases (empty list, user not found).
- **`continue` is the loop version:** skip an item at the top of the loop body instead of wrapping the body in an `if`.

```js run
function averageScore(scores) {
  if (!Array.isArray(scores)) throw new TypeError('scores must be an array');
  if (scores.length === 0) return 0;

  let sum = 0;
  for (const score of scores) sum += score;
  return sum / scores.length;
}

console.log(averageScore([80, 90, 100]), averageScore([]));
```

```output
90 0
```

## Key points

- **Guard clause = handle a special case at the top and return early.**
- **Keeps the main logic flat** and at the end of the function.
- **One condition per guard,** in the order you'd explain the rules.
- **Throw for misuse, return for expected edge cases.**
- **In loops, `continue` plays the same role.**

## Remember

- Special cases first, return early, happy path last.
- If you see `else` after a `return`, you can usually drop the `else`.
