## Definition

A **quantifier** says how often something may appear: `*` (0 or more), `+` (1 or more), `?` (0 or 1), `{2,4}` (2 to 4).

They're **greedy**: they take as much as possible. A `?` behind them makes them **lazy**: as little as possible.

## Example

```js run
const html = '<b>Goku</b> and <b>Vegeta</b>';

console.log(html.match(/<b>.*<\/b>/)[0]); // greedy
console.log(html.match(/<b>.*?<\/b>/)[0]); // lazy
```

```output
<b>Goku</b> and <b>Vegeta</b>
<b>Goku</b>
```

## How it works

| Quantifier | Means        |
| ---------- | ------------ |
| `a*`       | none or more |
| `a+`       | at least one |
| `a?`       | maybe one    |
| `a{3}`     | exactly 3    |
| `a{2,}`    | 2 or more    |
| `a{2,4}`   | 2 to 4       |

**What greedy does:** `.*` first runs to the end of the text. Then it goes back, step by step, until the rest of the pattern fits. So it finds the **last** `</b>`. Lazy goes forward step by step and stops at the **first** one.

**Often there's a better way than lazy:** say what may _not_ come. That's clearer and faster:

```js run
const text = 'say "hi" and "bye"';

console.log(text.match(/"[^"]*"/g)); // quote, anything but a quote, quote
```

```output
['"hi"', '"bye"']
```

**A quantifier belongs to the one thing before it.** For a longer part you need a group:

```js run
console.log(/^ha+$/.test('haaa'), /^(ha)+$/.test('hahaha'));
console.log(/^\d{1,3}(,\d{3})*$/.test('1,234,567'));
```

```output
true true
true
```

## Key points

- **`*` can match nothing.** `/\d*/` matches every text, also an empty one.
- **`?` has two jobs:** "maybe one" after a character, "lazy" after another quantifier.
- **Don't read HTML with regex.** For small things it's fine, for real HTML use `DOMParser`.
- **Two quantifiers inside each other** like `(a+)+` can freeze the page (last lesson).

## Remember

- Greedy takes all it can, `?` makes it lazy.
- `"[^"]*"` is better than `".*?"`.
