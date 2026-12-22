## Definition

`switch (value)` compares one value against several `case`s using **[[strict-equality|strict equality]]** (`===`) and jumps to the first match, or to `default` if nothing matches. From there it **keeps running** the following cases ("fall-through") until it meets a `break` (or a `return`).

## Example

```js run
function element(nature) {
  switch (nature) {
    case 'fire':
      return 'Katon';
    case 'water':
      return 'Suiton';
    case 'lightning':
    case 'thunder': // two cases, one result
      return 'Raiton';
    default:
      return 'Unknown nature';
  }
}

console.log([element('fire'), element('thunder'), element('sand')]);
```

```output
['Katon', 'Raiton', 'Unknown nature']
```

## How it works

**Strict comparison** means no type conversion: `switch (input)` with `input = '1'` never matches `case 1:`. Values from forms, URLs and `localStorage` are strings, so convert them first.

**Fall-through** is how grouped cases work (`'lightning'` falls into `'thunder'`), but a **forgotten `break`** is a classic bug:

```js run
const rank = 'chunin';
switch (rank) {
  case 'genin':
    console.log('D-rank missions');
  case 'chunin':
    console.log('C-rank missions'); // matched here
  case 'jonin':
    console.log('A-rank missions'); // no break: falls through
    break;
  default:
    console.log('no missions');
}
```

```output
C-rank missions
A-rank missions
```

Inside a function, `return` ends the `switch` too, which is why the first example needs no `break`.

More rules:

- **`default`** runs when nothing matches. It can be anywhere, but put it last; fall-through applies to it too.
- **The whole `switch` is one block.** Two cases that both declare `let x` clash; wrap a case's code in `{ }` to give it its own [[scope|scope]].
- **`switch (true)`** with conditions as cases (`case score >= 90:`) works but an `else if` chain is usually clearer.
- **For value lookups, an object or `Map` is often shorter:** `const names = { fire: 'Katon', water: 'Suiton' }; names[nature] ?? 'Unknown nature'`.

## Key points

- **`switch` compares with `===`:** no type conversion.
- **It runs from the matching case until `break` or `return`.**
- **Grouped cases** use fall-through on purpose; forgotten `break`s are bugs.
- **`default`** handles everything else.
- **Wrap case bodies in `{ }`** when they declare variables.
- **A lookup object** is often simpler than a `switch` that maps values.

## Remember

- Every case needs a `break` or `return`, unless falling through is the point.
- `'1'` never matches `case 1`.
