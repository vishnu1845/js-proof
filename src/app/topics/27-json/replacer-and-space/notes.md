## Definition

`JSON.stringify(value, replacer, space)`: the **replacer** chooses or changes what goes into the text, **space** makes it readable.

An object can also have a method **`toJSON()`** that says how it wants to be saved.

## Example

```js run
const user = { name: 'Bulma', password: 'secret', age: 16 };

console.log(JSON.stringify(user, ['name', 'age'])); // only these keys
console.log(JSON.stringify(user, null, 2)); // 2 spaces
```

```output
{"name":"Bulma","age":16}
{
  "name": "Bulma",
  "password": "secret",
  "age": 16
}
```

## How it works

**A function as replacer** is called for every key. Return the new value, or `undefined` to leave it out:

```js run
const user = { name: 'Bulma', password: 'secret', tags: new Set(['a', 'b']) };

const text = JSON.stringify(user, (key, value) => {
  if (key === 'password') return undefined;
  if (value instanceof Set) return [...value];
  return value;
});
console.log(text);
```

```output
{"name":"Bulma","tags":["a","b"]}
```

**A small surprise:** `toJSON` runs _before_ the replacer. So for a date the replacer already gets text, not a `Date`. If you need the original, use `this[key]` in a normal function.

**`toJSON`** is the place for your own [[class|classes]]. `Date` has one, that's why dates become ISO text:

```js run
class Money {
  constructor(amount, currency) {
    this.amount = amount;
    this.currency = currency;
  }
  toJSON() {
    return `${this.amount} ${this.currency}`;
  }
}

console.log(JSON.stringify({ price: new Money(120, 'INR') }));
```

```output
{"price":"120 INR"}
```

**`space`** can be a number (at most 10) or a text like `'\t'`. Use it for files that people read, not for API requests: it only makes them bigger.

## Key points

- **`JSON.stringify(data, null, 2)`** is the one to remember, for logs and files.
- **The list form** (`['name']`) also applies to nested objects: keys that aren't listed disappear everywhere.
- **The replacer is called first with an empty key** and the whole value.
- **For secrets,** a list of allowed keys is safer than a list of forbidden ones.

## Remember

- Second argument: what. Third argument: how it looks.
- `toJSON()` for your own classes.
