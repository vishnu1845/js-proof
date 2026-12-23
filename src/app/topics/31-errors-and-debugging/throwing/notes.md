## Definition

**`throw`** stops the current function and sends a value to the nearest `catch`. You can throw anything, but always throw an **`Error`** object.

Only an `Error` has a message, a type and a stack trace that shows where it happened.

## Example

```js run
function setAge(age) {
  if (!Number.isInteger(age)) throw new TypeError('age must be a whole number');
  if (age < 0) throw new RangeError('age must not be negative');
  return `age is ${age}`;
}

console.log(setAge(19));
try {
  setAge(-5);
} catch (error) {
  console.log(`${error.name}: ${error.message}`);
}
```

```output
age is 19
RangeError: age must not be negative
```

## How it works

**Why not throw text?** It works, but the person who catches it gets nothing useful:

```js run
try {
  throw 'something went wrong';
} catch (error) {
  console.log(error.message, error.stack);
  console.log(error instanceof Error);
}
```

```output
undefined undefined
false
```

**Throw early.** Check the arguments at the top. Then the error shows the real cause, not a strange crash ten lines later:

```js run
function greet(user) {
  if (!user?.name) throw new TypeError('greet needs a user with a name');
  return `Hi ${user.name}`;
}

try {
  greet({});
} catch (error) {
  console.log(error.message);
}
```

```output
greet needs a user with a name
```

**Throw or return?** Throw when something is broken and the function can't do its job. For normal, expected answers return a value: "no search results" is an empty list, not an error.

**`throw` is a statement,** so you can't use it inside an expression like `name ?? throw …`. Write an `if`, or a small helper:

```js run
const fail = (message) => {
  throw new Error(message);
};

const config = { port: 3000 };
const port = config.port ?? fail('port is missing');
console.log(port);
```

```output
3000
```

## Key points

- **`throw new Error('…')`**, with `new` by habit. `Error('…')` does the same.
- **No line break after `throw`:** `throw` alone on a line is a syntax error.
- **Good messages** say what was expected and what came: `expected a number, got "abc"`.
- **No secrets in messages:** they end up in logs and on screens.
- **In [[promise|promises]]** `throw` inside `then` or an async function becomes a rejection.

## Remember

- Always throw `Error` objects.
- Broken → throw. Expected → return.
