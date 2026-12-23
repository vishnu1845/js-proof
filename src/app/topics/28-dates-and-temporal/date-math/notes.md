## Definition

To **add days**, use `setDate(getDate() + n)` on a copy: it handles the end of the month for you. For a **difference**, subtract two dates and divide the milliseconds.

For whole days, work in UTC, so that clock changes can't disturb you.

## Example

```js run
function addDays(date, days) {
  const copy = new Date(date);
  copy.setUTCDate(copy.getUTCDate() + days);
  return copy;
}

const start = new Date('2026-12-30T00:00:00Z');
console.log(addDays(start, 5).toISOString().slice(0, 10));
console.log(addDays(start, -30).toISOString().slice(0, 10));
```

```output
2027-01-04
2026-11-30
```

## How it works

**Differences:** minus gives milliseconds.

```js run
const DAY = 24 * 60 * 60 * 1000;
const from = new Date('2026-12-23T00:00:00Z');
const to = new Date('2027-01-01T00:00:00Z');

console.log((to - from) / DAY, 'days');
```

```output
9 days
```

With local times and a clock change in between, you get something like `8.958`. Use `Math.round`, or compute with `Date.UTC(year, month, day)`.

**Adding months is tricky.** What's one month after 31 January? The `Date` rolls over into March:

```js run
const jan31 = new Date('2026-01-31T00:00:00Z');
jan31.setUTCMonth(jan31.getUTCMonth() + 1);

console.log(jan31.toISOString().slice(0, 10)); // 31 February → 3 March
```

```output
2026-03-03
```

For a subscription you want 28 February. So check if the day has changed, and go back to the last day of the month (you'll write that in the exercise).

**Sorting by date** works with minus. ISO texts can be sorted directly, because the biggest unit comes first:

```js run
const days = ['2026-12-25', '2025-01-01', '2026-02-14'];
console.log(days.toSorted());
```

```output
['2025-01-01', '2026-02-14', '2026-12-25']
```

## Key points

- **`+ 24 * 60 * 60 * 1000` isn't always one day** in local time.
- **Age:** compare month and day too, don't divide by 365.
- **`a <= b` works, `a == b` doesn't.** Compare timestamps.
- **For serious date work** use Temporal, or a library like date-fns until all your users have it.

## Remember

- Days: `setUTCDate` on a copy. Difference: minus, then divide.
- Months: watch out for the 29th, 30th and 31st.
