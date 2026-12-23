## Definition

Since ES2026 a reviver gets a third argument with the **source text** of a value: `context.source`. And **`JSON.rawJSON(text)`** writes a number exactly as you give it.

Together they let big numbers travel through JSON without losing digits.

## Example

```js run
const text = '{"id": 9007199254740993}';

const data = JSON.parse(text, (key, value, { source }) => (key === 'id' ? BigInt(source) : value));
console.log(data.id);
```

```output
9007199254740993n
```

## How it works

Normally the reviver gets the finished number, and then it's too late: the digit is gone. `source` is the original text, `'9007199254740993'`. It exists only for simple values (numbers, strings, `true`, `null`), not for objects and arrays.

**And back:** `JSON.rawJSON` puts the text into the output as it is, without quotes:

```js run
const id = 9007199254740993n;

console.log(JSON.stringify({ id: JSON.rawJSON(String(id)) }));
```

```output
{"id":9007199254740993}
```

**Both ways in two small functions:**

```js run
const toJson = (value) =>
  JSON.stringify(value, (k, v) => (typeof v === 'bigint' ? JSON.rawJSON(String(v)) : v));

const fromJson = (text) =>
  JSON.parse(text, (k, v, { source }) =>
    typeof v === 'number' && !Number.isSafeInteger(v) && /^-?\d+$/.test(source)
      ? BigInt(source)
      : v,
  );

const text = toJson({ id: 9007199254740993n, level: 5 });
console.log(text);
console.log(fromJson(text));
```

```output
{"id":9007199254740993,"level":5}
{id: 9007199254740993n, level: 5}
```

## Key points

- **`rawJSON` accepts only simple values.** Objects and arrays throw a `SyntaxError`.
- **Money:** `source` also saves you from `0.1` problems, if you pass the text to a decimal library.
- **The other side must be able to read it.** Many programs also lose digits. Text ids are still the safest.
- **Support:** in all major browsers since 2025. For older ones, use text.

## Remember

- Read: `(key, value, { source })`. Write: `JSON.rawJSON(text)`.
- It's for numbers that don't fit into a normal `number`.
