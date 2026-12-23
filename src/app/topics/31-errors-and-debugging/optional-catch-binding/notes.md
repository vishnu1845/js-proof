## Definition

Since ES2019 you can write **`catch {`** without `(error)` when you don't need the error.

It's a small thing: no unused variable, and it says clearly "I know it can fail, and the reason doesn't matter".

## Example

```js run
function isJson(text) {
  try {
    JSON.parse(text);
    return true;
  } catch {
    return false;
  }
}

console.log(isJson('{"a": 1}'), isJson('{a: 1}'));
```

```output
true false
```

## How it works

Good cases are questions with a yes/no answer or a simple default, where every failure means the same:

```js run
function parseOr(text, fallback) {
  try {
    return JSON.parse(text);
  } catch {
    return fallback;
  }
}

console.log(parseOr('[1, 2]', []));
console.log(parseOr('', []));
```

```output
[1, 2]
[]
```

**If different things can go wrong, you need the error.** Without it, a typo in your own code looks like bad data:

```js run
function getName(text) {
  try {
    const user = JSON.parse(text);
    return usr.name; // typo! a ReferenceError
  } catch {
    return 'Guest'; // hides the typo
  }
}
console.log(getName('{"name": "Naruto"}'));
```

```output
Guest
```

Keep the `try` as small as possible: only the line that you expect to fail.

## Key points

- **`catch {}` with an empty block** is a smell. Write a comment that says why it's fine to ignore the error.
- **Only the variable is optional.** `try` still needs a `catch` or a `finally`.
- **`catch ({ message })`** works too: you can destructure the error.

## Remember

- No need for the error → `catch {`.
- Small `try` blocks, or you hide your own bugs.
