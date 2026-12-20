## Definition

**JavaScript** is a programming language that started in web browsers to make pages interactive, and now also runs servers, apps and tools. It is high-level (no memory management by hand), **dynamically typed** (a variable can hold any type of value), and functions are values you can pass around. Its official standard is called [[ecmascript]]. Despite the name, it has nothing to do with Java.

## Example

A variable doesn't have a fixed type. The **value** inside it does:

```js run
let value = 42;
console.log(typeof value);

value = 'Naruto';
console.log(typeof value);
```

```output
number
string
```

## How it works

JavaScript checks types while the code runs, not before. That makes small programs quick to write, and it's why tools like TypeScript exist for big ones: they add type checks before the code runs.

Functions are values, just like numbers and strings. You can store them in variables and pass them to other functions:

```js run
const shout = (text) => text.toUpperCase() + '!';
const heroes = ['goku', 'luffy'];

console.log(heroes.map(shout));
```

```output
['GOKU!', 'LUFFY!']
```

Your code runs on a single thread: one line at a time, start to finish. Work that has to wait (a timer, a network reply) is put aside and runs later, when the current code has finished. That's the job of the [[event-loop|event loop]] (Topic 32):

```js run
console.log('first');
setTimeout(() => console.log('third (runs later)'), 0);
console.log('second');
```

```output
first
second
third (runs later)
```

## Key points

- **Not Java:** the name was a marketing choice in 1995. The languages are unrelated.
- **Dynamically typed:** values have types, variables don't. `typeof` tells you a value's type.
- **Functions are first-class values:** store them, pass them, return them. Callbacks, `map` and [[closure|closures]] all build on this.
- **Several styles in one language:** plain functions, objects with prototypes, and classes all work.
- **Single-threaded with an event loop:** one piece of code runs at a time; waiting work runs later.
- **Compiled while it runs:** engines turn hot code into fast machine code on the fly (JIT compilation), so modern JavaScript is fast.
- **The language vs the platform:** `document`, `fetch` and `setTimeout` come from the browser or Node, not from the language itself (next lesson).

## Remember

- JavaScript: dynamically typed, functions are values, one thing at a time with an event loop.
- Variables don't have types; values do.
