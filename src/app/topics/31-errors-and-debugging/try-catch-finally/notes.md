## Definition

**`try`** runs code that may fail, **`catch`** runs if it throws an error, and **`finally`** always runs at the end.

Without a `catch`, an error stops the current code and goes up to the caller, and further up, until somebody catches it.

## Example

```js run
function readAge(text) {
  try {
    const user = JSON.parse(text);
    return user.age;
  } catch (error) {
    console.log('bad data:', error.name);
    return null;
  } finally {
    console.log('checked');
  }
}

console.log(readAge('{"age": 23}'));
console.log(readAge('oops'));
```

```output
checked
23
bad data: SyntaxError
checked
null
```

## How it works

As soon as a line in `try` throws, the rest of the `try` is skipped and `catch` gets the error. If nothing throws, `catch` is skipped. `finally` runs in both cases, even after a `return`.

**Errors travel up the [[call-stack|call stack]].** You can catch them far away from where they happened:

```js run
function deep() {
  throw new Error('something broke');
}
function middle() {
  deep();
  console.log('never printed');
}

try {
  middle();
} catch (error) {
  console.log('caught:', error.message);
}
console.log('the program goes on');
```

```output
caught: something broke
the program goes on
```

**Don't `return` in `finally`.** It replaces the real result, and it even swallows an error:

```js run
function strange() {
  try {
    throw new Error('important!');
  } finally {
    return 'all good'; // the error is gone
  }
}
console.log(strange());
```

```output
all good
```

**Pass on what you can't handle.** Check the error, handle your case, and throw the rest again:

```js run
function parse(text) {
  try {
    return JSON.parse(text);
  } catch (error) {
    if (error instanceof SyntaxError) return null; // I know this one
    throw error; // somebody else's problem
  }
}
console.log(parse('{bad'));
```

```output
null
```

## Key points

- **`finally` is for cleaning up:** hide the spinner, close the connection.
- **`try/catch` works only for code that runs now.** For [[promise|promises]] you need `await` inside the `try`.
- **Don't wrap everything.** Catch where you can do something useful: show a message, try again, use a default.
- **An empty `catch {}`** hides bugs. Log at least.
- **Syntax errors in your own file** can't be caught: the file doesn't even start.

## Remember

- `catch` when it fails, `finally` always.
- Never `return` in `finally`.
