## Definition

**`Temporal`** is the new date and time API of JavaScript. It has a separate type for each kind of date, months from 1 to 12, and objects that never change.

It's part of ES2027 and replaces `Date` for new code.

## Example

```js
const start = Temporal.PlainDate.from('2026-12-30');
const end = start.add({ days: 5 });

start.toString(); // '2026-12-30' (not changed)
end.toString(); // '2027-01-04'
end.month; // 1 (January is 1!)
```

## How it works

Every trap of `Date` is gone:

| Problem with `Date`         | In `Temporal`                             |
| --------------------------- | ----------------------------------------- |
| months 0–11                 | months 1–12                               |
| `set…` changes the object   | every method returns a new one            |
| only local time and UTC     | every time zone, by name                  |
| "just a date" doesn't exist | `Temporal.PlainDate`                      |
| strange parsing             | strict ISO text, or an error              |
| no differences              | `until()` and `since()` give a `Duration` |

**The month problem, solved:**

```js
Temporal.PlainDate.from('2026-01-31').add({ months: 1 }).toString(); // '2026-02-28'
```

With `Date` the same step lands in March:

```js run
const date = new Date('2026-01-31T00:00:00Z');
date.setUTCMonth(1);

console.log(date.toISOString().slice(0, 10));
```

```output
2026-03-03
```

**Now:** `Temporal.Now.plainDateISO()` is today's date for the user, `Temporal.Now.instant()` is this moment.

**From and to `Date`,** for old code:

```js
const instant = date.toTemporalInstant();
const oldDate = new Date(instant.epochMilliseconds);
```

## Can you use it already?

Firefox has it since version 139 (2025), Chrome and Edge since 144 (January 2026), and Safari since 27.3 (December 2026). Many people still have an older Safari, so for public pages you need a [[polyfill|polyfill]] for a while. Check first:

```js
if (!('Temporal' in globalThis)) await import('temporal-polyfill/global');
```

In a browser that has it, try these examples in the Playground.

## Key points

- **Immutable:** you can pass dates around without copying them.
- **`<` and `>` throw** on purpose. Use `Temporal.PlainDate.compare(a, b)` or `a.equals(b)`.
- **The polyfill is big.** For one small calculation it isn't worth it.
- **In an interview:** say what's wrong with `Date`, and that Temporal fixes it with separate types.

## Remember

- Months from 1, never changes, one type for each kind of date.
- Use it with a check or a polyfill until all your users have it.
