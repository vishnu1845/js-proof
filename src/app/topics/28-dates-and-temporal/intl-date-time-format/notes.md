## Definition

**`Intl.DateTimeFormat`** shows a date in the way people in a country expect it. **`Intl.RelativeTimeFormat`** makes texts like "3 days ago".

You choose the language and the parts. The browser knows the rules, so you need no library for this.

## Example

```js run
const date = new Date('2026-12-25T00:00:00Z');
const show = (locale) => date.toLocaleDateString(locale, { timeZone: 'UTC', dateStyle: 'long' });

console.log(show('en-US'));
console.log(show('en-GB'));
console.log(show('de-DE'));
```

```output
December 25, 2026
25 December 2026
25. Dezember 2026
```

## How it works

**Quick styles:** `dateStyle` and `timeStyle` with `'full'`, `'long'`, `'medium'` or `'short'`.

**Or choose the parts:**

```js run
const date = new Date('2026-12-25T00:00:00Z');
const format = new Intl.DateTimeFormat('en-US', {
  timeZone: 'UTC',
  weekday: 'short',
  month: 'short',
  day: 'numeric',
});

console.log(format.format(date));
console.log(format.formatToParts(date).find((part) => part.type === 'weekday').value);
```

```output
Fri, Dec 25
Fri
```

**Relative time.** It doesn't calculate for you: you say how many of which unit. With `numeric: 'auto'` you get words like "yesterday":

```js run
const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });

console.log(rtf.format(-1, 'day'));
console.log(rtf.format(3, 'week'));
console.log(rtf.format(0, 'year'));
console.log(new Intl.RelativeTimeFormat('es', { numeric: 'auto' }).format(-1, 'day'));
```

```output
yesterday
in 3 weeks
this year
ayer
```

**Make the formatter once** if you use it often, for example in a long list. Creating it is much slower than using it.

## Key points

- **Give a `timeZone`** when the result must be the same for everybody, like in tests.
- **Never cut the result into pieces** or compare it with a fixed text. Browsers differ in small things like special spaces. Use `formatToParts`.
- **`undefined` as locale** means the language of the browser.
- **More in `Intl`:** numbers, lists, plural rules and sorting.

## Remember

- `new Intl.DateTimeFormat(locale, options).format(date)`.
- "3 days ago" → `Intl.RelativeTimeFormat`.
