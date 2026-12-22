## Definition

A [[utf-16|UTF-16]] string is **well-formed** when every surrogate is part of a proper pair. A **lone surrogate** (half of an emoji, left after a bad `slice` or from broken data) can't be encoded as UTF-8, which breaks `encodeURIComponent`, `TextEncoder` and network requests. **`str.isWellFormed()`** (ES2024) checks for lone surrogates, and **`str.toWellFormed()`** returns a copy with each one replaced by U+FFFD, the replacement character `�`.

## Example

```js run
const emoji = '👍';
const broken = 'Nice ' + emoji.slice(0, 1); // half an emoji: a lone surrogate

console.log([emoji.isWellFormed(), broken.isWellFormed()]);
console.log(broken.toWellFormed());
console.log(broken.toWellFormed().isWellFormed());
```

```output
[true, false]
Nice �
true
```

## How it works

High surrogates are code units `0xD800`–`0xDBFF`, low surrogates `0xDC00`–`0xDFFF`, and a valid pair is always high followed by low. A lone one is allowed inside a JavaScript string (strings are just code units), but **not** in UTF-8, which every network and file format uses.

Where that hurts:

```js run
const broken = 'id=' + '👍'.slice(0, 1);

try {
  encodeURIComponent(broken);
} catch (error) {
  console.log(error.name);
}
console.log(encodeURIComponent(broken.toWellFormed()));
```

```output
URIError
id%3D%EF%BF%BD
```

- `encodeURIComponent` throws a `URIError`;
- `TextEncoder` and `fetch` silently replace lone surrogates with `�`, so the data changes without warning.

Typical sources: cutting strings by code units (`slice`, `substring`, `maxlength` handling) in the middle of an emoji, reading binary data as text, and user input pasted from broken sources.

Use `isWellFormed()` to **validate** (reject or log bad input) and `toWellFormed()` to **repair** before encoding or sending. Better still, avoid creating lone surrogates: cut text with `[...str]` or `Intl.Segmenter` instead of raw indexes (lesson 8).

Support: all current browsers (Chrome 111, Firefox 119, Safari 16.4) and Node 20.

## Key points

- **Lone surrogates** are half of a [[surrogate-pair|surrogate pair]], usually half an emoji.
- **`isWellFormed()`** (ES2024) checks for them.
- **`toWellFormed()`** replaces each with `�` (U+FFFD).
- **`encodeURIComponent` throws** on them; `TextEncoder`/`fetch` change them silently.
- **Avoid them by cutting text by code points or graphemes.**

## Remember

- Check with `isWellFormed()`, fix with `toWellFormed()`, before encoding.
- Lone surrogates come from slicing through emoji.
