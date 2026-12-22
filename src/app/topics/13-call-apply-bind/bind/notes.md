## Definition

`fn.bind(thisArg, ...presetArgs)` **doesn't call** `fn`. It returns a new **[[bound-function|bound function]]** that, whenever it's called, calls `fn` with `this` fixed to `thisArg` and `presetArgs` placed before any new arguments. The binding is permanent: only `new` can override it.

## Example

```js run
class Timer {
  constructor(label) {
    this.label = label;
    this.ticks = 0;
    this.tick = this.tick.bind(this); // fix this once, in the constructor
  }

  tick() {
    this.ticks++;
    return `${this.label}: ${this.ticks}`;
  }
}

const timer = new Timer('Chunin exam');
const { tick } = timer; // taken out of the object…
tick();
console.log(tick()); // …but still bound to timer
```

```output
Chunin exam: 2
```

## How it works

`bind` solves the "lost `this`" problem (Topic 12, lesson 4) by creating a function that **remembers** its `this`. Typical places:

- **Event listeners in classes:** `button.addEventListener('click', this.handleClick.bind(this))`, or bind once in the constructor as above, so the same function can also be removed later with `removeEventListener`.
- **Callbacks** for `setTimeout`, [[promise|promises]] and libraries.
- **Partial application:** fixing some arguments (lesson 5).

What makes a bound function special:

- **`call`, `apply` and another `bind` can't change its `this`.**
- **`new` ignores the bound `this`** (but keeps the preset arguments), and the result is an instance of the original function.
- **`name`** is `'bound ' + fn.name`; **`length`** is the original's length minus the preset arguments.
- **It has no `prototype` property** of its own.
- **Each `bind` call creates a new function**, so `fn.bind(obj) !== fn.bind(obj)`. That matters for `removeEventListener`: keep a reference to the bound function.

```js run
function Ninja(name, village) {
  this.name = name;
  this.village = village;
}

const LeafNinja = Ninja.bind({ ignored: true }, 'Kakashi');
const kakashi = new LeafNinja('Leaf');

console.log([LeafNinja.name, LeafNinja.length, typeof LeafNinja.prototype]);
console.log(kakashi.name, kakashi.village, kakashi instanceof Ninja);
```

```output
['bound Ninja', 1, 'undefined']
Kakashi Leaf true
```

Arrow functions and arrow class fields (Topic 12, lesson 8) are the modern alternative for keeping `this`; `bind` is still the tool when you need a bound copy of an **existing** function.

## Key points

- **`bind` returns a new function;** it doesn't call anything.
- **`this` and the preset arguments are fixed** for every call.
- **Only `new` overrides the bound `this`.**
- **Bound functions:** name `'bound x'`, shorter `length`, no `prototype`.
- **Each `bind` makes a new function:** keep a reference for `removeEventListener`.

## Remember

- `const handler = this.method.bind(this)` keeps `this` wherever `handler` goes.
- `bind` twice, get two different functions.
