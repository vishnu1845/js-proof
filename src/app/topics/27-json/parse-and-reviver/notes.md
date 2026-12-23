## Definition

**`JSON.parse(text, reviver)`** builds a value from JSON text. The optional **reviver** is called for every key and can change the value on the way.

The classic use: turn date texts back into real `Date` objects.

## Example

```js run
const text = '{"name":"Nezuko","born":"2012-12-28T00:00:00.000Z"}';

const plain = JSON.parse(text);
console.log(typeof plain.born);

const user = JSON.parse(text, (key, value) => (key === 'born' ? new Date(value) : value));
console.log(user.born instanceof Date, user.born.getUTCFullYear());
```

```output
string
true 2012
```

## How it works

The reviver goes from the inside to the outside. The last call has an empty key and the whole result. Whatever you return is used; `undefined` removes the key:

```js run
JSON.parse('{"a":1,"b":[2]}', (key, value) => {
  console.log(JSON.stringify(key), JSON.stringify(value));
  return value;
});
```

```output
"a" 1
"0" 2
"b" [2]
"" {"a":1,"b":[2]}
```

**Always return `value` at the end.** A reviver that returns nothing gives you `undefined` for everything.

**Bad text throws a `SyntaxError`.** So data from outside belongs into a `try`:

```js run
function load(text, fallback) {
  try {
    return JSON.parse(text) ?? fallback;
  } catch {
    return fallback;
  }
}

console.log(load('{"theme":"dark"}', {}));
console.log(load('<!doctype html>', {})); // a server error page, for example
console.log(load('null', {}));
```

```output
{theme: 'dark'}
{}
{}
```

`Unexpected token '<'` is an error you'll meet often: it means the server sent HTML and not JSON. Look at the status and the URL first.

## Key points

- **By key or by pattern?** Knowing the key (`createdAt`) is safer. A pattern may hit a normal text that looks like a date.
- **`JSON.parse(null)`** gives `null`, because `null` becomes the text `'null'`. `JSON.parse(undefined)` throws.
- **Never use `eval`** to read JSON. It would run code.
- **A key called `__proto__`** in foreign data can be dangerous when you merge objects (Topic 47).

## Remember

- Reviver: `(key, value) => value`, and always return.
- Data from outside: `try/catch`.
