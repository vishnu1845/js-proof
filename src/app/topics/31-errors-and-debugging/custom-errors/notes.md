## Definition

A **custom error** is a [[class|class]] that extends `Error`. It gives your error its own name and room for extra data.

The code that catches it can check the type with `instanceof` and react in the right way.

## Example

```js run
class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
  }
}

try {
  throw new HttpError(404, 'User not found');
} catch (error) {
  console.log(error.name, error.status, error.message);
  console.log(error instanceof HttpError, error instanceof Error);
}
```

```output
HttpError 404 User not found
true true
```

## How it works

Call `super(message)` first, so `Error` sets the message and the stack. Then set the `name`, because it's `'Error'` by default. Then add your own fields.

**React by type.** Each kind of problem gets its own answer:

```js run
class ValidationError extends Error {
  name = 'ValidationError';
  constructor(field, message) {
    super(message);
    this.field = field;
  }
}
class NetworkError extends Error {
  name = 'NetworkError';
}

function explain(error) {
  if (error instanceof ValidationError) return `Check the field "${error.field}"`;
  if (error instanceof NetworkError) return 'You seem to be offline';
  throw error; // not one of ours
}

console.log(explain(new ValidationError('email', 'no @ found')));
console.log(explain(new NetworkError()));
```

```output
Check the field "email"
You seem to be offline
```

**A small family is enough.** One base class for your app lets others catch all your errors at once:

```js run
class AppError extends Error {
  get name() {
    return this.constructor.name;
  }
}
class LoginError extends AppError {}

const error = new LoginError('wrong password');
console.log(String(error), error instanceof AppError);
```

```output
LoginError: wrong password true
```

Careful with `constructor.name`: build tools shorten class names in production. If you show or compare the name, write it as text.

## Key points

- **Make one when somebody will catch it by type,** or when you need extra data. Otherwise `new Error('…')` is fine.
- **Set `name`,** so logs show `HttpError: …` and not `Error: …`.
- **Data in fields, not in the message:** `error.status === 404`, not `message.includes('404')`.
- **Pass on the `cause`:** `super(message, { cause })` (next lesson).

## Remember

- `extends Error`, `super(message)`, set `name`, add your fields.
- Catch by type, read the data from fields.
