## Definition

The three classic **`Date` traps**: months start at **0**, a text without a time is read as **UTC**, and the `set` methods **change** the date itself.

The API is from 1995 and can't be repaired without breaking old pages. That's why Temporal was made.

## Example

```js run
const date = new Date(Date.UTC(2026, 12, 1)); // month 12 is not December

console.log(date.toISOString().slice(0, 10));
console.log(new Date(Date.UTC(2026, 11, 1)).toISOString().slice(0, 10)); // 11 = December
```

```output
2027-01-01
2026-12-01
```

## How it works

**Trap 1: months 0–11, but days 1–31.** And values that are too big roll over without an error. That can be useful: day 0 is the last day of the month before.

```js run
const daysIn = (year, month) => new Date(Date.UTC(year, month, 0)).getUTCDate();

console.log(daysIn(2026, 2), daysIn(2028, 2)); // February, months counted from 1
console.log(new Date(Date.UTC(2026, 1, 31)).toISOString().slice(0, 10)); // 31 February?
```

```output
28 29
2026-03-03
```

**Trap 2: how text is read.**

| Text                  | Read as                             |
| --------------------- | ----------------------------------- |
| `'2026-12-25'`        | midnight **UTC**                    |
| `'2026-12-25T00:00'`  | midnight in the **user's** zone     |
| `'2026-12-25T00:00Z'` | midnight UTC                        |
| `'25/12/2026'`        | every browser may do something else |

So a birthday `'2026-12-25'` is shown as 24 December to people in America. For your own formats, cut the text yourself:

```js run
const [day, month, year] = '25/12/2026'.split('/').map(Number);
const date = new Date(Date.UTC(year, month - 1, day));

console.log(date.toISOString().slice(0, 10));
```

```output
2026-12-25
```

**Trap 3: `set…` changes the object,** also for everybody else who has it:

```js run
function nextWeek(date) {
  date.setUTCDate(date.getUTCDate() + 7); // changes the caller's date!
  return date;
}
const start = new Date('2026-12-25T00:00:00Z');
const end = nextWeek(start);
console.log(start === end, start.toISOString().slice(0, 10));

const safe = new Date(start); // copy first
safe.setUTCDate(1);
console.log(start.toISOString().slice(0, 10));
```

```output
true 2027-01-01
2027-01-01
```

## Key points

- **`getDay()` is the weekday** (0 = Sunday), **`getDate()` is the day of the month.** Easy to mix up.
- **`getYear()` is broken.** Use `getFullYear()`.
- **Two-digit years:** `new Date(26, 0)` is 1926.
- **Only ISO text is safe to parse.**

## Remember

- Month − 1 on the way in, month + 1 on the way out.
- Copy with `new Date(date)` before you use `set`.
