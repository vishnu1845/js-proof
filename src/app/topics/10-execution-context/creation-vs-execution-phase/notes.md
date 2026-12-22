## Definition

Every [[execution-context|execution context]] runs in two phases. In the **creation phase**, before any line runs, the engine scans the code and sets up its environment: it creates every declared name, decides `this`, and links the outer environment. In the **execution phase**, it runs the code line by line, assigning values and calling functions.

## Example

Because names are created first, some of them can be used above their line:

```js run
console.log(typeof greet); // created complete in the creation phase
console.log(level); // created as undefined in the creation phase

var level = 'Jonin'; // assigned in the execution phase
function greet() {}

console.log(level);
```

```output
function
undefined
Jonin
```

## How it works

**Creation phase**, for each declaration in the [[scope|scope]]:

| Declaration                            | Set up as                                          |
| -------------------------------------- | -------------------------------------------------- |
| `function name() {}`                   | the whole function, ready to call                  |
| `var name`                             | `undefined`                                        |
| `let name`, `const name`, `class Name` | created but **uninitialised** (temporal dead zone) |
| function parameters                    | the passed arguments (or `undefined`)              |

Then the engine sets `this` and stores the link to the outer environment.

**Execution phase:** the code runs from top to bottom. A `var` gets its value when its assignment line runs; a `let`/`const` becomes usable (and gets its value) when its declaration line runs.

Seen through the two phases, a puzzling snippet becomes simple:

```js run
function demo() {
  console.log(a, typeof b);
  var a = 1;
  function b() {}
  console.log(a);
}

demo();
```

```output
undefined function
1
```

Creation phase of `demo`'s context: `a` → `undefined`, `b` → the function. Execution phase: log `undefined function`, assign `a = 1`, log `1`.

## Key points

- **Creation first, execution second,** for every global and function context.
- **Creation:** function declarations complete, `var` = `undefined`, `let`/`const`/`class` uninitialised, parameters filled in, `this` decided, outer link stored.
- **Execution:** lines run in order; assignments happen only when their line runs.
- **"Hoisting" is just the creation phase** seen from the outside (lesson 8).
- **Nothing is physically moved:** the code stays where it is.

## Remember

- Creation phase: set up every name. Execution phase: run the lines.
- Functions are ready early, `var` is `undefined` early, `let`/`const` are off-limits early.
