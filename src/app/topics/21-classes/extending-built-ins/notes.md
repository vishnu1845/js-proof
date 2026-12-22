## Definition

`extends` works with built-in [[class|classes]] too: `class Crew extends Array`, `class AppError extends Error`, `class DefaultMap extends Map`. The subclass gets all the built-in behaviour (array `length`, error stack traces, Map storage) plus your own methods. This is something ES5 [[constructor-function|constructor functions]] couldn't do properly, because only the built-in constructor can create the special internal object, and `super()` lets it do that.

## Example

```js run
class ValidationError extends Error {
  constructor(field, message, options) {
    super(message, options); // Error sets message (and cause, ES2022)
    this.name = 'ValidationError'; // otherwise it would say "Error"
    this.field = field;
  }
}

try {
  throw new ValidationError('bounty', 'must be a number', { cause: 'got "lots"' });
} catch (error) {
  console.log(error instanceof ValidationError, error instanceof Error);
  console.log(String(error), error.field, error.cause);
  console.log(typeof error.stack);
}
```

```output
true true
ValidationError: must be a number bounty got "lots"
string
```

## How it works

**Custom errors** are the most common case. They let `catch` blocks tell errors apart (`if (error instanceof ValidationError)`), carry extra data (`field`, `status`, `code`), and still behave like normal errors (stack, `message`, `cause`). Always set `this.name`, since that's what `String(error)` and consoles show. A shortcut for a family of errors is `this.name = new.target.name` in a shared base class.

**Arrays:** a subclass of `Array` keeps the magic `length`, and methods like `map`, `filter` and `slice` return **instances of your subclass** (they use `Symbol.species` to decide):

```js run
class Crew extends Array {
  get captain() {
    return this[0];
  }
}

const crew = Crew.from(['Luffy', 'Zoro', 'Nami']);
const strong = crew.filter((name) => name !== 'Nami');

console.log(crew.length, crew.captain, strong instanceof Crew, strong.captain);
console.log([...crew] instanceof Crew, Array.isArray(crew));
```

```output
3 Luffy true Luffy
false true
```

(Spreading creates a plain array, so it's not a `Crew`.)

**Maps and Sets** are good candidates too, for example a Map that fills missing keys:

```js run
class DefaultMap extends Map {
  #makeDefault;
  constructor(makeDefault, entries) {
    super(entries);
    this.#makeDefault = makeDefault;
  }
  get(key) {
    if (!this.has(key)) this.set(key, this.#makeDefault(key));
    return super.get(key);
  }
}

const wins = new DefaultMap(() => 0);
wins.set('Luffy', wins.get('Luffy') + 1);
wins.set('Luffy', wins.get('Luffy') + 1);
console.log(wins.get('Luffy'), wins.get('Zoro'), wins.size);
```

```output
2 0 2
```

Things to watch:

- **Built-in constructors may call your overrides** (the `Map` and `Set` constructors call `this.set`/`this.add` for initial entries, before your fields exist).
- **Prefer composition for big changes:** wrapping an array in your own class is often simpler than extending `Array` when you want to restrict what callers can do.
- **Older [[transpiler|transpiled]] code (ES5 output)** couldn't extend built-ins correctly; native classes can.

## Key points

- **`extends Error` / `Array` / `Map`** works with native classes.
- **Custom errors:** call `super(message, options)`, set `this.name`, add fields.
- **`instanceof`** then tells error types apart in `catch`.
- **Array subclasses:** `map`/`filter` return the subclass (via `Symbol.species`); spread gives a plain array.
- **Built-in constructors can call your overridden methods** early.

## Remember

- Custom error = `extends Error` + `this.name`.
- Extend a built-in for "the same thing plus a bit"; wrap it to restrict.
