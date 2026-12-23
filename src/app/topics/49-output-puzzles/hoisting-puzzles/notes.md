## Definition

**Output puzzles** ask: "What does this log?" For [[hoisting|hoisting]] puzzles there's one method: first collect all declarations, then run the lines from top to bottom.

`var` starts as `undefined`, a function is ready at once, and `let`, `const` and `class` can't be used before their line (**TDZ**).

## Example

```js run script
console.log(typeof hello, typeof hero);

var hero = 'Goku';
var hello = 'text now';
function hello() {}

console.log(typeof hello, hero);
```

```output
function undefined
string Goku
```

## How it works

**Two rounds in your head:**

1. **Before the first line:** which `var`s and functions are in this [[scope|scope]]? A function wins over a `var` with the same name.
2. **Then line by line:** only now the assignments happen.

| Declaration                   | Before its line                             |
| ----------------------------- | ------------------------------------------- |
| `function f() {}`             | works completely                            |
| `var x = 1`                   | `undefined`                                 |
| `let x`, `const x`, `class X` | `ReferenceError`                            |
| `const f = () => {}`          | `ReferenceError` (it's a `const`!)          |
| `var f = function () {}`      | `undefined`, so calling it is a `TypeError` |

**The favorite trap:** an inner variable hides the outer one for the **whole** block, also above its line:

```js run
const hero = 'Naruto';

function show() {
  try {
    console.log(hero);
  } catch (error) {
    console.log(error.name);
  }
  const hero = 'Sasuke';
}
show();
```

```output
ReferenceError
```

You'd expect `Naruto`. But inside `show` there's another `hero`, and it isn't ready yet.

## Key points

- **Say your steps aloud** in the interview. The way counts more than the result.
- **`typeof x` in the TDZ** throws, too. For a name that doesn't exist at all it gives `'undefined'`.
- **Function parameters** are also variables of the function.

## Remember

- First collect the declarations, then run.
- `var` → `undefined`, function → ready, `let`/`const` → error.
