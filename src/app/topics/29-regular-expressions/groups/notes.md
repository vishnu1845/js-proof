## Definition

**Groups** `( )` do two things: they treat several characters as one unit, and they **remember** what they matched. With **`(?<name>…)`** you give the group a name.

Named groups came with ES2018 and make a regex much easier to read.

## Example

```js run
const { groups } = /(?<day>\d{2})\.(?<month>\d{2})\.(?<year>\d{4})/.exec('Born on 25.12.2003');

console.log(groups.year, groups.month, groups.day);
```

```output
2003 12 25
```

## How it works

| Syntax           | What it does                    |
| ---------------- | ------------------------------- |
| `(abc)`          | group, remembered with a number |
| `(?<name>abc)`   | group, remembered with a name   |
| `(?:abc)`        | group, not remembered           |
| `a\|b`           | `a` or `b`                      |
| `\1`, `\k<name>` | "the same text again"           |

**Numbers count from the left bracket.** `match[1]` is the first group. If it didn't take part, it's `undefined`:

```js run
const [, name, number] = /([a-z]+)(\d+)?/.exec('zoro');

console.log(name, number);
```

```output
zoro undefined
```

**Use groups in a replacement** with `$1` or `$<name>`:

```js run
const date = '2026-12-25';

console.log(date.replace(/(\d+)-(\d+)-(\d+)/, '$3.$2.$1'));
console.log('Uzumaki Naruto'.replace(/(?<last>\w+) (?<first>\w+)/, '$<first> $<last>'));
```

```output
25.12.2026
Naruto Uzumaki
```

**A backreference finds repeated text,** like a word that was written twice:

```js run
const text = 'This is is a test';

console.log(text.match(/\b(\w+) \1\b/)[0]);
console.log(text.replace(/\b(\w+) \1\b/g, '$1'));
```

```output
is is
This is a test
```

**Brackets around "or":** `/^cat|dog$/` means "starts with cat" or "ends with dog". You probably want `/^(?:cat|dog)$/`.

## Key points

- **Use `(?:…)`** if you don't need the content. Then the numbers of the other groups don't change.
- **`groups` is `undefined`** if there are no named groups. And the whole match can be `null`: check first.
- **More than two groups?** Give them names.
- **Since ES2025** the same name may appear in two alternatives: `(?<year>\d{4})-|-(?<year>\d{4})`.

## Remember

- `( )` remembers, `(?: )` only groups, `(?<name> )` has a name.
- In the replacement: `$1`, `$<name>`.
