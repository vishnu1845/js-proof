## Definition

**UTC** is the world's reference time. A **time zone** says how local clocks differ from it, for example `Asia/Kolkata` is UTC+5:30.

The rule: **store and send UTC, show local time.**

## Example

```js run
const launch = new Date('2026-12-31T18:30:00Z');

const inZone = (timeZone) =>
  launch.toLocaleString('en-GB', { timeZone, dateStyle: 'short', timeStyle: 'short' });

console.log(inZone('UTC'));
console.log(inZone('Asia/Kolkata'));
console.log(inZone('America/New_York'));
```

```output
31/12/2026, 18:30
01/01/2027, 00:00
31/12/2026, 13:30
```

## How it works

It's one moment, shown on three clocks. In India it's already the new year. The `Date` is the same all the time.

**An offset isn't a time zone.** `+01:00` is only a number. `Europe/Berlin` is a rule: +1 in winter, +2 in summer. For events in the future you need the name of the zone, because rules can change.

```js run
const hourIn = (iso, timeZone) =>
  new Date(iso).toLocaleTimeString('en-GB', { timeZone, hour: '2-digit', minute: '2-digit' });

console.log(hourIn('2026-01-15T12:00:00Z', 'Europe/Berlin')); // winter
console.log(hourIn('2026-07-15T12:00:00Z', 'Europe/Berlin')); // summer
```

```output
13:00
14:00
```

**Days with 23 or 25 hours exist,** when the clocks change. So "one day later" isn't always "+24 hours".

**The zone of the user:**

```js
Intl.DateTimeFormat().resolvedOptions().timeZone; // for example 'Asia/Kolkata'
```

**Be careful with `getTimezoneOffset()`:** it gives minutes, and with the opposite sign. For India it's `-330`.

## Which kind of time do you have?

| Case                              | Store                            |
| --------------------------------- | -------------------------------- |
| something happened (order, login) | UTC timestamp                    |
| a birthday, a holiday             | only the date: `'2026-12-25'`    |
| an alarm at 7:00                  | only the time                    |
| a meeting in the future           | local time **and** the zone name |

## Key points

- **Tests that depend on the time zone** fail on the server, which often runs in UTC. Set `TZ=UTC` or give the zone.
- **`new Date().getDate()` on the server** is the day of the server, not of the user.
- **Never add hours by hand** to "convert" a zone. Use `timeZone` in `Intl`.

## Remember

- Store UTC, show local.
- Offset = number, zone = rule with a name.
