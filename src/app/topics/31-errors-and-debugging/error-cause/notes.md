## Definition

**`cause`** keeps the original error inside a new one: `new Error('Could not load the profile', { cause: error })`.

So you can give a clear message without losing the technical reason.

## Example

```js run
function loadConfig(text) {
  try {
    return JSON.parse(text);
  } catch (error) {
    throw new Error('The config file is broken', { cause: error });
  }
}

try {
  loadConfig('{oops');
} catch (error) {
  console.log(error.message);
  console.log('because of a', error.cause.name);
}
```

```output
The config file is broken
because of a SyntaxError
```

## How it works

A low-level error like "Unexpected token o" tells the user nothing. A new error with a good message helps, but then the old one is lost. `cause` keeps both, and the browser console and Node print the whole chain.

**Each layer adds what it knows:**

```js run
const query = () => {
  throw new Error('connection refused');
};
const getUser = (id) => {
  try {
    return query();
  } catch (cause) {
    throw new Error(`could not load user ${id}`, { cause });
  }
};
const openPage = () => {
  try {
    return getUser(7);
  } catch (cause) {
    throw new Error('profile page failed', { cause });
  }
};

try {
  openPage();
} catch (error) {
  for (let e = error; e; e = e.cause) console.log('-', e.message);
}
```

```output
- profile page failed
- could not load user 7
- connection refused
```

**In your own [[class|class]],** pass the options on:

```js run
class DatabaseError extends Error {
  name = 'DatabaseError';
  constructor(message, options) {
    super(message, options);
  }
}

const error = new DatabaseError('save failed', { cause: new Error('disk full') });
console.log(error.cause.message);
```

```output
disk full
```

## Key points

- **Second argument, as an object:** `{ cause: error }`.
- **`cause` can be anything,** but an error is what you want.
- **`JSON.stringify(error)` gives `{}`.** For a logging service, pick `name`, `message`, `stack` and `cause` yourself.
- **Don't wrap at every level.** Do it where you can add something useful.

## Remember

- New message for people, `cause` for developers.
- `new Error(message, { cause: error })`.
