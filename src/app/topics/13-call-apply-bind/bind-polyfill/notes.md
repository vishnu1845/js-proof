## Definition

Writing your own `bind` is a classic interview task that checks whether you really understand `this`, [[closure|closures]] and `new`. A simple version returns a function that calls the original with `apply`. A **complete** one also handles **`new`**: when the [[bound-function|bound function]] is used as a constructor, the bound `this` must be ignored and a real instance of the original function created.

## Example

The simple version (Topic 12 wrote this one):

```js run
Function.prototype.simpleBind = function (thisArg, ...preset) {
  const original = this;
  return function (...later) {
    return original.apply(thisArg, [...preset, ...later]);
  };
};

function intro(greeting) {
  return `${greeting}, I am ${this.name}`;
}
console.log(intro.simpleBind({ name: 'Itachi' }, 'Hello')());
```

```output
Hello, I am Itachi
```

## How it works

The simple version breaks with `new`:

```js run
Function.prototype.simpleBind = function (thisArg, ...preset) {
  const original = this;
  return function (...later) {
    return original.apply(thisArg, [...preset, ...later]);
  };
};

function Ninja(name) {
  this.name = name;
}

const target = {};
const Bound = Ninja.simpleBind(target);
const made = new Bound('Kisame');

console.log(made.name, target.name, made instanceof Ninja);
```

```output
undefined Kisame false
```

`new Bound(…)` created an object, but the bound function ignored it and wrote `name` onto `target` instead. The real `bind` gets this right. To match it:

1. **Detect `new`.** Inside the returned function, `new.target` (ES2015) is set only when it was called with `new`.
2. **Construct the original instead.** `new original(...args)` builds a real instance of the original, with the preset arguments still first. (Careful with `Reflect.construct(original, args, new.target)`: there `new.target` is the wrapper, so the instance would get the wrapper's `prototype`, not the original's.)
3. **Otherwise call normally** with the bound `this`.

```js
Function.prototype.myBind = function (thisArg, ...preset) {
  const original = this;
  return function bound(...later) {
    const args = [...preset, ...later];
    if (new.target) return new original(...args);
    return original.apply(thisArg, args);
  };
};
```

What a [[polyfill|polyfill]] still can't copy exactly: the real bound function has no `prototype`, a `name` of `'bound …'` and a reduced `length`. Those can be set with `Object.defineProperty`, but interviewers mostly look for the `this`, preset-arguments and `new` behaviour.

Also check `typeof this === 'function'` at the start and throw a `TypeError` otherwise, as the real `bind` does.

## Key points

- **Simple bind:** keep the original, return a function that `apply`s it with the saved `this` and preset arguments.
- **`new` must win:** detect it with `new.target`.
- **With `new`, construct the original** with `new original(...args)`, keeping preset arguments.
- **Throw a `TypeError`** if `bind` is called on a non-function.
- **`name`, `length` and `prototype`** differ in polyfills unless you set them.

## Remember

- A complete `bind` = `this` + preset arguments + `new` support.
- `new.target` tells a function it was called with `new`.
