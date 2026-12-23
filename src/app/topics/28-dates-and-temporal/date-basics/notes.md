## Definition

A **`Date`** holds one number: the milliseconds since 1 January 1970, 00:00 UTC. Everything else, like the day or the hour, is computed from it.

So a `Date` is a moment in time. It has no time zone and no format of its own.

## Example

```js run
const date = new Date('2026-12-25T10:30:00Z');

console.log(date.getTime());
console.log(date.toISOString());
console.log(date.getUTCDate(), date.getUTCHours());
console.log(new Date(0).toISOString());
```

```output
1798194600000
2026-12-25T10:30:00.000Z
25 10
1970-01-01T00:00:00.000Z
```

## How it works

**Four ways to make one:**

```js
new Date(); // now
new Date('2026-12-25T10:30:00Z'); // from ISO text
new Date(2026, 11, 25, 10, 30); // year, month (0–11!), day, hour, minute: local time
new Date(1798194600000); // from a timestamp
```

**Now as a number:** `Date.now()` is short and fast. For measuring how long something takes, use `performance.now()`, because the computer's clock can be changed while your code runs.

**Every [[accessor-property|getter]] exists twice:** `getHours()` for the time zone of the user, `getUTCHours()` for UTC. The date is the same, only the view is different.

**An invalid date doesn't throw.** You get an object with `NaN` inside:

```js run
const date = new Date('not a date');

console.log(date.getTime());
console.log(Number.isNaN(date.getTime()));
try {
  date.toISOString();
} catch (error) {
  console.log(error.name);
}
```

```output
NaN
true
RangeError
```

**Two dates are never `===`,** because they're objects. Compare the numbers:

```js run
const a = new Date('2026-01-01T00:00:00Z');
const b = new Date('2026-01-01T00:00:00Z');

console.log(a === b, a.getTime() === b.getTime());
console.log(a < new Date('2026-01-02T00:00:00Z')); // < and > work
```

```output
false true
true
```

## Key points

- **`Date()` without `new`** gives a text, not a date.
- **Save and send ISO text** (`toISOString()`) or the timestamp.
- **`+date`** and `Number(date)` give the timestamp, too.
- **Some APIs use seconds,** not milliseconds. A date in January 1970 is the sign: multiply by 1000.

## Remember

- One number inside: milliseconds since 1970, UTC.
- Compare with `getTime()`, check with `Number.isNaN`.
