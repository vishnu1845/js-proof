## Remember

**Hoisting** means the engine creates all declarations before it runs the code, so some names can be used before their line.

## Answer

A function declaration is ready to call. `var` exists with the value `undefined`. `let`, `const` and `class` exist too, but reading them before their line throws. That is the temporal dead zone.

## Add this

- Nothing really moves. "Moved to the top" is only a picture; the engine makes the names while it sets up the scope.
- A function expression follows its variable: `const run = () => {}` can't be called before its line.

## Proof

```js run
console.log(greet());
console.log(score);

function greet() {
  return 'hello';
}
var score = 10;

try {
  console.log(level);
} catch (error) {
  console.log(error.name);
}
let level = 5;
```

```output
hello
undefined
ReferenceError
```

## Trap

"`let` and `const` are not hoisted" is the common wrong answer. If they weren't, the inner `level` would not block an outer variable with the same name. It does.

## Follow-ups

### Why does the temporal dead zone exist?

To turn a silent bug into a loud one. With `var` you get `undefined` and the mistake shows up much later.

### What wins: a function or a var with the same name?

The function, until the `var` line assigns a value. After that line the name holds the assigned value.
