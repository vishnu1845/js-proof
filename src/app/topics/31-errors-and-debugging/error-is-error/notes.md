## Definition

**`Error.isError(value)`** tells you if a value is a real error object. It came with ES2026.

It's like `Array.isArray`, but for errors. It also works for errors from another frame, where `instanceof` fails.

## Example

```js run
console.log(Error.isError(new TypeError('x')));
console.log(Error.isError({ name: 'Error', message: 'fake' }));
console.log(Error.isError('just text'));
```

```output
true
false
false
```

## How it works

`instanceof` only looks at the [[prototype-chain|prototype chain]]. That goes wrong in two ways.

**It can be fooled:**

```js run
const fake = Object.create(Error.prototype);

console.log(fake instanceof Error); // looks like one
console.log(Error.isError(fake)); // but isn't
```

```output
true
false
```

**It says no to real errors from another place.** Every iframe has its own `Error` [[class|class]]. An error from there isn't an instance of _your_ `Error`:

```js
const frame = document.createElement('iframe');
document.body.append(frame);
const error = new frame.contentWindow.Error('from the frame');

error instanceof Error; // false: another Error class
Error.isError(error); // true
```

**A good use: `catch` can get anything.** Before you read `message`, make sure it's an error:

```js run
function toMessage(thrown) {
  return Error.isError(thrown) ? thrown.message : `Unknown problem: ${String(thrown)}`;
}

console.log(toMessage(new Error('no internet')));
console.log(toMessage('oops'));
```

```output
no internet
Unknown problem: oops
```

## Key points

- **In normal app code `instanceof Error` is fine.** Use `isError` in libraries, in logging, and with iframes.
- **For your own classes** you still need `instanceof HttpError`.
- **Not in all major browsers yet.** Check support, or fall back: `Error.isError?.(x) ?? x instanceof Error`.
- **`DOMException` counts too,** for example an `AbortError`.

## Remember

- `Error.isError` asks "is it a real error?", `instanceof` asks "is this prototype in the chain?".
- Same idea as `Array.isArray`.
