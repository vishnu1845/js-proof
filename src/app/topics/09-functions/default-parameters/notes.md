## Definition

A **default parameter** (ES2015) gives a parameter a value to use when its argument is **`undefined`** (missing or passed as `undefined`): `function greet(name = 'ninja')`. The default is an expression, **evaluated at call time, on every call** that needs it, and it can use earlier parameters.

## Example

```js run
function greet(name = 'ninja', punctuation = '!') {
  return `Hello, ${name}${punctuation}`;
}

console.log(greet());
console.log(greet('Shikamaru'));
console.log(greet(undefined, '?')); // undefined → default
console.log(greet(null)); // null is a value → no default
```

```output
Hello, ninja!
Hello, Shikamaru!
Hello, ninja?
Hello, null!
```

## How it works

**Only `undefined` triggers a default.** `null`, `0`, `''` and `false` are real values and are used as given. (Before ES2015, people wrote `name = name || 'ninja'`, which wrongly replaced `0` and `''` too.)

**Evaluated at call time:** a default like `[]`, `{}`, `Date.now()` or a function call runs again for each call that uses it. So a default array is **new every time**, unlike in Python:

```js run
let calls = 0;
const nextId = () => ++calls;

function addItem(item, list = [], id = nextId()) {
  list.push(`${id}:${item}`);
  return list;
}

console.log(addItem('kunai'));
console.log(addItem('shuriken')); // a fresh [] and a new id
console.log(addItem('scroll', ['0:old'])); // the given array is used
console.log(calls);
```

```output
['1:kunai']
['2:shuriken']
['0:old', '3:scroll']
3
```

**Earlier parameters are in [[scope|scope]]:** `function area(width, height = width)` works. Later ones aren't yet initialised (TDZ), so `function f(a = b, b = 1)` throws when `a` needs its default.

Defaults combine well with destructuring for options objects (Topic 15): `function connect({ host = 'localhost', port = 8080 } = {})`.

A parameter with a default (and everything after it) doesn't count in the function's `length` (lesson 8).

## Key points

- **`param = value`** is used when the argument is `undefined`.
- **`null`, `0`, `''`, `false` don't trigger defaults.**
- **Defaults are evaluated on each call:** a default `[]` is always fresh.
- **Defaults can use earlier parameters,** not later ones.
- **Better than `x = x || fallback`,** which replaces [[falsy|falsy]] values.

## Remember

- Defaults kick in only for `undefined`.
- They run at call time, every time.
