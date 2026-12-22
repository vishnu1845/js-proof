## Definition

**Scope** is the part of the code where a variable can be used. JavaScript has four kinds. **Global [[scope|scope]]**: the top level of a classic script, visible everywhere. **Module scope**: the top level of a module file, visible in that file only. **Function scope**: inside a function, for every declaration there. **Block scope**: inside any `{ }` (an `if`, a loop, or a bare block), for `let`, `const` and `class`.

## Example

```js run
const village = 'Leaf'; // module scope: this whole file

function mission() {
  const leader = 'Kakashi'; // function scope

  if (true) {
    const member = 'Naruto'; // block scope
    console.log(village, leader, member);
  }

  console.log(typeof member); // gone after its block
}

mission();
console.log(typeof leader); // gone after its function
```

```output
Leaf Kakashi Naruto
undefined
undefined
```

## How it works

Scopes nest like boxes. Code can always look **outwards** (into every scope around it) but never **inwards**. Topic 11 explains how the lookup works: the [[scope-chain|scope chain]].

Function parameters and everything declared in the body belong to the function's scope. Each **call** gets fresh variables: two calls never share them.

A block is any pair of braces that isn't a function or an object literal. You can even write one on its own to keep a temporary variable short-lived:

```js run
{
  const temp = 'only needed here';
  console.log(temp);
}

console.log(typeof temp);
```

```output
only needed here
undefined
```

Each kind of loop body is a block, and so is each `catch (error) { }` clause: `error` exists only inside it.

## Key points

- **Global:** top level of a classic script; shared by every script on the page.
- **Module:** top level of a module; private to that file unless exported.
- **Function:** parameters, `var`, `let`, `const` and functions declared inside a function.
- **Block:** `let`, `const` and `class` inside `{ }`; `var` ignores blocks.
- **Look out, never in:** inner code sees outer variables; outer code can't see inner ones.
- **Keep scopes small:** declare variables in the smallest block that needs them.

## Remember

- Four scopes: global, module, function, block.
- `let`/`const` follow blocks; `var` follows functions.
