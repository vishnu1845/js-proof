## Definition

**Parameters** are the names in a function's definition (`function greet(name)`); **arguments** are the values passed in a call (`greet('Hinata')`). Each parameter is a local variable set to the matching argument. Missing arguments make their parameters `undefined`, extra arguments are ignored, and **`return`** ends the function and gives back a value (`undefined` if there's none).

## Example

```js run
function introduce(name, village) {
  return `${name} of the ${village} village`;
}

console.log(introduce('Hinata', 'Leaf'));
console.log(introduce('Gaara')); // missing argument → undefined
console.log(introduce('Kakashi', 'Leaf', 'extra', 42)); // extras are ignored

function noReturn() {
  const x = 1;
}
console.log(noReturn());
```

```output
Hinata of the Leaf village
Gaara of the undefined village
Kakashi of the Leaf village
undefined
```

## How it works

**JavaScript never checks the number of arguments.** That's flexible, but it means you handle missing values yourself: with default parameters (lesson 3), [[rest-parameter|rest parameters]] (lesson 4) or a [[guard-clause|guard clause]].

**How values are passed** ("pass by sharing"): the parameter gets a **copy of the value** in the argument. For [[primitive|primitives]] that's the value itself, so reassigning the parameter never affects the caller. For objects, the value is a **reference**: the parameter and the caller's variable point to the **same** object, so **changing** the object is visible outside, but **reassigning** the parameter isn't.

```js run
function train(ninja, level) {
  level = level + 10; // local copy of a primitive
  ninja.chakra += 10; // same object as the caller's
  ninja = { name: 'clone' }; // only the local variable now points elsewhere
}

const lee = { name: 'Lee', chakra: 50 };
let lvl = 1;
train(lee, lvl);
console.log(lee, lvl);
```

```output
{name: 'Lee', chakra: 60} 1
```

**`return`** stops the function at once. Watch out for automatic semicolon insertion: a line break right after `return` ends the statement, so `return` + new line + `{ … }` returns `undefined`. Keep the value (or its opening bracket) on the same line as `return`.

A function returns **one** value; to return several, return an array or object and destructure it (Topic 15).

## Key points

- **Parameters** are names in the definition; **arguments** are values in the call.
- **Missing arguments are `undefined`;** extras are ignored.
- **No `return` (or a bare `return`) gives `undefined`.**
- **Primitives are copied; objects are shared:** mutation shows outside, reassignment doesn't.
- **Never put a line break right after `return`.**

## Remember

- JavaScript doesn't check argument counts: missing ones are `undefined`.
- A function can change an object you pass in, but can't replace your variable.
