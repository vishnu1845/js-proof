## Definition

Temporal has one type per question: **`PlainDate`** (a day), **`PlainTime`** (a time), **`Instant`** (a moment), **`ZonedDateTime`** (a moment in a place), and **`Duration`** (a length of time).

Choosing the right type is half of the work. With it, many mistakes become impossible.

## Example

```js
const meeting = Temporal.ZonedDateTime.from('2026-12-25T10:00[Asia/Kolkata]');

meeting.withTimeZone('America/New_York').toString();
// '2026-12-24T23:30:00-05:00[America/New_York]'
meeting.toInstant().toString(); // '2026-12-25T04:30:00Z'
```

## How it works

| I have…                       | Type             | Example                |
| ----------------------------- | ---------------- | ---------------------- |
| a birthday, a holiday         | `PlainDate`      | `2026-12-25`           |
| an alarm                      | `PlainTime`      | `07:00`                |
| date and time, place unknown  | `PlainDateTime`  | `2026-12-25T10:00`     |
| a log entry, "created at"     | `Instant`        | `2026-12-25T04:30:00Z` |
| a meeting in a city           | `ZonedDateTime`  | `…[Asia/Kolkata]`      |
| "2 hours and 30 minutes"      | `Duration`       | `PT2H30M`              |
| a credit card, a report month | `PlainYearMonth` | `2026-12`              |

**Durations and differences:**

```js
const today = Temporal.PlainDate.from('2026-12-23');
const party = Temporal.PlainDate.from('2027-01-01');

today.until(party).days; // 9
today.until(party, { largestUnit: 'week' }).toString(); // 'P1W2D'
Temporal.Duration.from({ minutes: 90 }).total('hours'); // 1.5
```

**Clock changes are handled.** One day later is the same time on the clock, 24 hours later may not be:

```js
const before = Temporal.ZonedDateTime.from('2026-03-28T12:00[Europe/Berlin]');

before.add({ days: 1 }).hour; // 12
before.add({ hours: 24 }).hour; // 13 (the clocks went forward)
```

You can see the same jump with `Date` and `Intl`:

```js run
const before = new Date('2026-03-28T11:00:00Z');
const after = new Date(before.getTime() + 24 * 60 * 60 * 1000);
const berlin = (date) =>
  date.toLocaleTimeString('en-GB', {
    timeZone: 'Europe/Berlin',
    hour: '2-digit',
    minute: '2-digit',
  });

console.log(berlin(before), berlin(after));
```

```output
12:00 13:00
```

**Showing them** works with `Intl` as usual: `party.toLocaleString('en-IN', { dateStyle: 'long' })`.

## Key points

- **`Instant` has no day and no hour.** For those you must say _where_: `instant.toZonedDateTimeISO('Asia/Kolkata')`.
- **You can't mix types by accident:** a `PlainDate` plus a time zone question is an error, not a wrong answer.
- **ISO text for all of them:** `toString()` and `from()` fit together, so they're easy to save.
- **`round()`** exists too: round a time to the next 15 minutes in one call.

## Remember

- Day → `PlainDate`, moment → `Instant`, moment in a place → `ZonedDateTime`.
- `add` days or `add` hours: think about which one you mean.
