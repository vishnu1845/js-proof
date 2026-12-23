## Definition

For `this` puzzles look at the **call**, not at the function: **`new`** → the new object, **`call`/`apply`/`bind`** → the given object, **`obj.f()`** → `obj`, **`f()`** → `undefined`.

An **[[arrow-function|arrow function]]** ignores all of that. It uses the `this` from where it was created.

## Example

```js run
const hero = {
  name: 'Goku',
  normal() {
    return this?.name;
  },
  arrow: () => typeof this,
};

console.log(hero.normal());
const { normal } = hero;
console.log(normal());
console.log(hero.arrow());
```

```output
Goku
undefined
undefined
```

## How it works

**Go through the questions in this order. The first yes wins:**

1. Is it an arrow function? → `this` from outside. Finished.
2. Was it called with `new`? → the new object.
3. `call`, `apply` or `bind`? → the first argument.
4. Is there a dot before the call? → what's **left of the dot**.
5. Nothing → `undefined` (in old sloppy scripts: the [[global-object|global object]]).

**The lost `this`** appears when a method is passed on:

```js run
class Button {
  label = 'Save';
  click() {
    return this?.label ?? 'lost';
  }
}

const button = new Button();
const run = (callback) => callback();

console.log(run(button.click)); // passed without its object
console.log(run(() => button.click()));
console.log(run(button.click.bind(button)));
```

```output
lost
Save
Save
```

**Only the last dot counts:** in `a.b.c()`, `this` is `a.b`.

## Key points

- **`bind` can't be changed any more.** A second `bind` or `call` does nothing.
- **`setTimeout(obj.method)`** loses `this`. In browsers it's then the window.
- **All code in modules and [[class|classes]] is strict,** so a lost `this` is `undefined`.
- **Methods in object literals:** don't write them as arrow functions.

## Remember

- `new` → `bind`/`call` → dot → nothing.
- Arrow functions: `this` from outside.
