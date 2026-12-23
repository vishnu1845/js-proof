## Definition

An **`AggregateError`** is one error that holds several others in its `errors` array.

`Promise.any` throws it when all [[promise|promises]] fail. You can also make one yourself, for example for all problems in a form.

## Example

```js run
const problems = [new Error('name is empty'), new Error('email has no @')];
const error = new AggregateError(problems, 'The form has 2 problems');

console.log(error.name, '-', error.message);
for (const problem of error.errors) console.log('*', problem.message);
```

```output
AggregateError - The form has 2 problems
* name is empty
* email has no @
```

## How it works

The arguments are in an unusual order: first the list of errors, then the message, then the options like `cause`.

**Check everything, then throw once.** The user sees all problems at the same time, not one after the other:

```js run
function validate(user) {
  const errors = [];
  if (!user.name) errors.push(new Error('name is empty'));
  if (!(user.age >= 18)) errors.push(new Error('must be 18 or older'));

  if (errors.length > 0) throw new AggregateError(errors, 'Invalid user');
  return user;
}

try {
  validate({ name: '', age: 12 });
} catch (error) {
  console.log(
    error.message,
    error.errors.map((e) => e.message),
  );
}
```

```output
Invalid user ['name is empty', 'must be 18 or older']
```

**From `Promise.any`:**

```js run
const down = (name) => Promise.reject(new Error(`${name} is down`));

try {
  await Promise.any([down('server A'), down('server B')]);
} catch (error) {
  console.log(error instanceof AggregateError, error.errors.length);
}
```

```output
true 2
```

## Key points

- **`error.errors`** is a normal array, in the order you gave.
- **It's a real `Error`:** `instanceof Error` is `true`.
- **`Promise.all` doesn't use it:** there you get only the first error.
- **For forms** a plain list of messages is often simpler. Use `AggregateError` when you need to _throw_ them.

## Remember

- `new AggregateError(errors, message)`: the list comes first.
- `Promise.any` with only failures → `AggregateError`.
