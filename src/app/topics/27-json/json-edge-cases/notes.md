## Definition

Some values are a problem for JSON: **`BigInt`** and **circular** objects throw an error, **big numbers** lose digits, and **dates** come back as text.

The first two are easy to notice. The last two are quiet bugs.

## Example

```js run
const hero = { name: 'Goku' };
hero.self = hero;

for (const value of [{ id: 10n }, hero]) {
  try {
    JSON.stringify(value);
  } catch (error) {
    console.log(error.name);
  }
}
```

```output
TypeError
TypeError
```

## How it works

**Big ids lose digits.** Numbers in JavaScript are exact only up to 2⁵³ − 1. A database id from Java or Go can be bigger:

```js run
const text = '{"id": 9007199254740993}';

console.log(JSON.parse(text).id); // the last digit is wrong
```

```output
9007199254740992
```

Nobody complains, and later you load the wrong user. The usual fix: the server sends such ids as **text**: `"id": "9007199254740993"`.

**BigInt:** choose text, and convert it back when you read it:

```js run
const text = JSON.stringify({ id: 9007199254740993n }, (key, value) =>
  typeof value === 'bigint' ? value.toString() : value,
);
console.log(text);
console.log(BigInt(JSON.parse(text).id));
```

```output
{"id":"9007199254740993"}
9007199254740993n
```

**Circles** mostly come from trees where the child knows its parent, or from DOM elements and framework objects by accident. Send only the fields you need.

**Dates are always UTC** in JSON. A date at midnight in India is still the day before in UTC:

```js run
const midnightInIndia = new Date('2026-12-25T00:00:00+05:30');

console.log(JSON.stringify(midnightInIndia));
```

```output
"2026-12-24T18:30:00.000Z"
```

For a birthday or a holiday, send the plain text `"2026-12-25"`, not a `Date`.

## Key points

- **`-0` becomes `0`,** `NaN` becomes `null`.
- **An invalid date becomes `null`** and doesn't throw.
- **`structuredClone`** handles circles, dates, Maps and BigInt. But it gives you a copy, not text.
- **Big numbers:** ES2026 has a built-in way to keep all digits (next lesson).

## Remember

- Throws: BigInt, circles. Silent: big numbers, dates.
- Big ids travel as text.
