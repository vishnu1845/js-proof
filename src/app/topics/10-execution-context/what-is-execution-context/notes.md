## Definition

An **execution context** is the environment the engine creates to run a piece of code. It keeps track of everything that code needs: which variables and functions exist (its **[[lexical-environment|lexical environment]]**), what `this` is, and where the code is in its run. There are three kinds: one **global** execution context for the top-level code, a new **function** execution context for **every call** of a function, and one for each `eval`.

## Example

Every call gets its own context, so each call has its own variables, even for the same function:

```js run
function train(ninja) {
  const message = `${ninja} is training`;
  console.log(message);
}

train('Naruto'); // context 1: ninja = 'Naruto'
train('Sasuke'); // context 2: ninja = 'Sasuke'
```

```output
Naruto is training
Sasuke is training
```

## How it works

Think of an execution context as a box the engine builds before running some code, holding:

- **The lexical environment:** a record of the names declared here (variables, functions, parameters), plus a link to the **outer** environment, so lookups can continue outwards (the [[scope-chain|scope chain]], Topic 11).
- **The `this` value** for this code.
- **The position** in the code, so the engine can pause here while another function runs and come back later.

Contexts are created in two steps (next lesson): a **creation phase** that sets up all the names, and an **execution phase** that runs the code line by line.

The engine keeps the contexts on a stack, the **[[call-stack|call stack]]**: the context on top is the one running. When a function is called, its new context is pushed on top; when it returns, it's popped off and the one below continues:

```js run
function inner() {
  console.log('inner runs on top of outer');
}

function outer() {
  console.log('outer starts');
  inner(); // a new context is pushed, then popped
  console.log('outer continues');
}

outer();
```

```output
outer starts
inner runs on top of outer
outer continues
```

## Key points

- **Execution context = everything needed to run some code:** its variables, its outer link, `this`, and where it is.
- **One global context** for the top level; **one new function context per call**; one per `eval`.
- **Each call is fresh:** two calls of the same function never share local variables.
- **Two phases:** creation (set up names) then execution (run lines).
- **Contexts live on the call stack;** only the top one runs.
- **This model explains** [[hoisting|hoisting]], [[scope|scope]], [[closure|closures]], `this` and [[stack-overflow|stack overflows]], which is why interviewers love it.

## Remember

- An execution context is the box the engine builds to run code: variables + outer link + `this`.
- Every function call creates a new one and pushes it on the call stack.
