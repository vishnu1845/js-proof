## Definition

In JavaScript, functions are **first-class values**: you can store them in variables, arrays and objects, pass them as **arguments**, and **return** them from other functions, like any other value. A function passed to another function is a **callback**; a function that takes or returns functions is a **higher-order function**.

## Example

```js run
const shout = (text) => text.toUpperCase() + '!';
const whisper = (text) => text.toLowerCase() + '...';

function say(text, style) {
  return style(text); // style is a callback
}

console.log(say('Believe it', shout));
console.log(say('Believe it', whisper));

const styles = { shout, whisper }; // stored in an object
console.log(styles.shout('rasengan'));
```

```output
BELIEVE IT!
believe it...
RASENGAN!
```

## How it works

Because functions are values, behaviour can be **passed around** like data. That's how most of JavaScript works:

- array methods take callbacks: `map`, `filter`, `sort`, `find`, `forEach`;
- events: `button.addEventListener('click', handler)`;
- async code: `setTimeout(fn, 100)`, `promise.then(fn)`;
- configuration: passing a comparison or formatting function.

**Pass the function, don't call it.** `setTimeout(save, 100)` passes `save`; `setTimeout(save(), 100)` calls it right away and passes its result. When you need arguments, wrap it: `setTimeout(() => save(draft), 100)`.

**Returning functions** creates new functions from settings, with [[closure|closures]] remembering them (Topic 11):

```js run
function multiplier(factor) {
  return (n) => n * factor; // a new function, remembering factor
}

const double = multiplier(2);
const triple = multiplier(3);
console.log(double(10), triple(10));
console.log([1, 2, 3].map(triple));
```

```output
20 30
[3, 6, 9]
```

Combining small functions into bigger ones (composition) is the core of functional style: `pipe(trim, toLowerCase, slugify)(title)`.

## Key points

- **Functions are values:** store, pass and return them.
- **Callback:** a function passed in to be called later.
- **Higher-order function:** takes or returns functions (`map`, `multiplier`).
- **Pass `fn`, not `fn()`,** unless you want its result.
- **Returned functions remember their surroundings** (closures).

## Remember

- A function name without `()` is the function itself; with `()` it's a call.
- Higher-order functions turn behaviour into a parameter.
