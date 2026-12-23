## Definition

A **lookaround** checks what comes before or after, without making it part of the match: **`(?=…)`** followed by, **`(?!…)`** not followed by, **`(?<=…)`** after, **`(?<!…)`** not after.

Lookbehind came with ES2018.

## Example

```js run
const text = 'Price: ₹120, weight: 80kg, tax: ₹20';

console.log(text.match(/(?<=₹)\d+/g)); // numbers after ₹
console.log(text.match(/\d+(?=kg)/g)); // numbers before kg
```

```output
['120', '20']
['80']
```

## How it works

The engine looks to the side, says yes or no, and stays where it is. So `₹` is checked but not included.

| Syntax    | Name                | Means                       |
| --------- | ------------------- | --------------------------- |
| `a(?=b)`  | lookahead           | `a`, if `b` follows         |
| `a(?!b)`  | negative lookahead  | `a`, if `b` doesn't follow  |
| `(?<=b)a` | lookbehind          | `a`, if `b` is before it    |
| `(?<!b)a` | negative lookbehind | `a`, if `b` isn't before it |

**The famous one: commas in a number.** Find every place that has groups of three digits behind it:

```js run
const format = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, ',');

console.log(format(1234567), format(999));
```

```output
1,234,567 999
```

Read it like this: a place inside the number (`\B`), followed by 3, 6 or 9 digits, and then the end. In real code use `n.toLocaleString()`, but this is a popular interview question.

**Several rules at once,** for example for a password. Each lookahead checks one rule from the start:

```js run
const strong = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/;

console.log(strong.test('Naruto2026'), strong.test('naruto2026'), strong.test('Na1'));
```

```output
true false false
```

It works, but separate checks are friendlier: then you can tell the user _which_ rule is missing.

## Key points

- **They match a place, not characters.** So they can be put next to each other.
- **"Not followed by"** is hard without them. `/foo(?!bar)/` is the short way.
- **Often a group is simpler:** match everything, and take only `match[1]`.

## Remember

- `=` yes, `!` no, `<` looks back.
- They check, but they don't take.
