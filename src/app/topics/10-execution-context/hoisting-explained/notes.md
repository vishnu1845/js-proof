## Definition

**Hoisting** isn't a separate feature: it's what the **creation phase** of an [[execution-context|execution context]] looks like from the outside. Before any line runs, the engine has already created every declared name in the [[scope|scope]], so some names can be used above their declaration. Which ones, and with what value, depends on how they were declared.

## Example

A function and a `var` with the same name, the classic interview question (run as a classic script):

```js run script
console.log(typeof hero);

var hero = 'Goku';
function hero() {}

console.log(typeof hero);
```

```output
function
string
```

## How it works

Run it through the two phases:

**Creation phase.** The engine finds `var hero` and `function hero() {}`. Function declarations are set up complete, and a `var` with a name that already exists doesn't replace it. So `hero` holds the **function**.

**Execution phase.** Line 1 logs `'function'`. Line 3 runs the assignment `hero = 'Goku'` (the `var` part was already done). The function declaration line does nothing at run time. The last line logs `'string'`.

One catch: this only works in a classic script or inside a function. At the top level of a **module**, function declarations behave like `let`, so a `var` and a function with the same name is a `SyntaxError` before anything runs. One more reason modules are safer.

With the phases in mind, every [[hoisting|hoisting]] rule has a reason:

| Rule                                                              | Because, in the creation phase…                                       |
| ----------------------------------------------------------------- | --------------------------------------------------------------------- |
| Function declarations work above their line                       | they're created complete                                              |
| `var` is `undefined` above its line                               | it's created with `undefined`; the value comes in the execution phase |
| `let`/`const`/`class` throw above their line                      | they're created **uninitialised** (TDZ)                               |
| A function expression (`var f = function…`) can't be called early | `f` is just a `var`: `undefined`                                      |
| Function beats `var` of the same name                             | a `var` never overwrites an existing name in the creation phase       |

The same applies inside every function call, because each call's context has its own creation phase:

```js run
function battle() {
  console.log(attack());
  function attack() {
    return 'Kamehameha';
  }
}

battle();
```

```output
Kamehameha
```

## Key points

- **Hoisting = the creation phase:** names are created before code runs; code doesn't move.
- **Function declarations:** created complete, usable above their line.
- **`var`:** created as `undefined`; assigned when its line runs.
- **`let`, `const`, `class`:** created uninitialised; using them early throws (TDZ).
- **Same name, function and `var`:** the function wins at first, then the `var` assignment replaces it.
- **Each function call** has its own creation phase for its own declarations.

## Remember

- Hoisting is the creation phase seen from outside: declarations exist before the code runs.
- Functions are ready early, `var` is `undefined` early, `let`/`const` are locked early.
