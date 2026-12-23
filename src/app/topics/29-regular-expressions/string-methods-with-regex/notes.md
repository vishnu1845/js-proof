## Definition

**`match`** finds one match, or a list of all with `g`. **`matchAll`** finds all **with their groups**. **`replace`** changes them, and **`split`** cuts at them.

`replace` also takes a function, which makes it very powerful.

## Example

```js run
const text = 'Goku: 9001, Vegeta: 8500';

console.log(text.match(/\d+/g));
for (const match of text.matchAll(/(\w+): (\d+)/g)) {
  console.log(match[1], Number(match[2]));
}
```

```output
['9001', '8500']
Goku 9001
Vegeta 8500
```

## How it works

| I want…                     | Use                             |
| --------------------------- | ------------------------------- |
| yes or no                   | `regex.test(text)`              |
| the first match with groups | `text.match(regex)`             |
| all matches, only the text  | `text.match(regex)` with `g`    |
| all matches with groups     | `text.matchAll(regex)` with `g` |
| the position                | `text.search(regex)`            |
| to change them              | `text.replace(regex, …)`        |

**No match:** `match` gives `null`, not an empty list. So `text.match(/x/g).length` can crash. Use `?? []`:

```js run
const count = (text) => (text.match(/!/g) ?? []).length;

console.log(count('Go!! Go!'), count('hello'));
```

```output
3 0
```

**A function as replacement** gets the match, then the groups, and returns the new text:

```js run
const camel = (text) => text.replace(/-(\w)/g, (_, letter) => letter.toUpperCase());
console.log(camel('background-color'));

const template = 'Hi {name}, you have {count} points';
const data = { name: 'Nami', count: 3 };
console.log(template.replace(/\{(\w+)\}/g, (all, key) => data[key] ?? all));
```

```output
backgroundColor
Hi Nami, you have 3 points
```

**`split` with a regex** can handle messy separators:

```js run
console.log('ramen, dango;  sushi'.split(/\s*[,;]\s*/));
console.log('a1b2c'.split(/\d/));
```

```output
['ramen', 'dango', 'sushi']
['a', 'b', 'c']
```

## Key points

- **`replace` without `g`** changes only the first match.
- **`matchAll` needs `g`** and gives an iterator: loop over it, or spread it into an array.
- **`$&` in the replacement** is the whole match, `$$` a real dollar sign. With text from a user, use a function: `() => userText`.
- **Groups in `split`** are included in the result.

## Remember

- With groups and all matches: `matchAll`.
- `match` can be `null`: `?? []`.
