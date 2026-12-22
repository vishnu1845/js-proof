## Definition

A **lexical environment** is the structure that holds the names declared in a piece of code. It has two parts: an **environment record** (the names and their current values) and a reference to the **outer** lexical environment (the one around the place the code was written). Every [[execution-context|execution context]] has one, and so does every block that declares `let`, `const` or `class`. Following the outer references is how variable lookup works.

## Example

Three nested environments, each pointing outwards:

```js run
const village = 'Leaf'; // module environment

function mission() {
  const leader = 'Kakashi'; // mission's function environment

  for (const member of ['Naruto']) {
    // block environment: member → outer: mission → outer: module → outer: global
    console.log(member, leader, village);
  }
}

mission();
```

```output
Naruto Kakashi Leaf
```

## How it works

When code reads a name, the engine checks the current environment record. If the name isn't there, it follows the outer reference and checks again, and so on until the global environment. That chain of environments is the [[scope-chain|**scope chain**]] (Topic 11), and it's fixed by where code is **written**: a function's environment always points to the environment where the function was defined.

A function keeps a reference to the environment it was created in. When it's called, its new environment's outer link is set to that saved one. That's why a function returned from another function still sees the variables around it, a [[closure|**closure**]]:

```js run
function makeNinja(name) {
  // makeNinja's environment: name
  return () => `${name} is ready`; // remembers this environment
}

const ready = makeNinja('Hinata'); // makeNinja has returned...
console.log(ready()); // ...but its environment lives on
```

```output
Hinata is ready
```

Loops with `let` show that blocks get their own environments too: each round of `for (let i …)` creates a new environment with its own `i` (Topic 11, closures in loops).

## Key points

- **Lexical environment = environment record + outer reference.**
- **Created for** the global code, each module, each function call, and each block with `let`/`const`/`class`.
- **Lookup walks outwards** through the outer references: the [[scope|scope]] chain.
- **"Lexical"** means the outer reference is set by where the code is written, not where it's called.
- **Functions remember their defining environment;** that's what makes closures work.
- **An environment stays alive** while a function that references it can still be called.

## Remember

- Every scope is a lexical environment: its names plus a link to the outer one.
- Lookups follow the links outwards; functions keep the link to where they were written.
