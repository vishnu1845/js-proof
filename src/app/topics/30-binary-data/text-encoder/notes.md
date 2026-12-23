## Definition

**`TextEncoder`** turns text into bytes (always UTF-8). **`TextDecoder`** turns bytes back into text.

In UTF-8 a character takes 1 to 4 bytes. So the length of a text and its size in bytes are different things.

## Example

```js run
const bytes = new TextEncoder().encode('Hé!');

console.log([...bytes]);
console.log(new TextDecoder().decode(bytes));
```

```output
[72, 195, 169, 33]
Hé!
```

## How it works

| Character | Bytes in UTF-8 | `length` in JavaScript |
| --------- | -------------- | ---------------------- |
| `a`       | 1              | 1                      |
| `é`       | 2              | 1                      |
| `₹`, `न`  | 3              | 1                      |
| `😀`      | 4              | 2                      |

**Why it matters:** servers, databases and `localStorage` have limits in bytes, not in characters:

```js run
const size = (text) => new TextEncoder().encode(text).length;

for (const text of ['ramen', 'रामेन', '🍜']) {
  console.log(text, text.length, size(text));
}
```

```output
ramen 5 5
रामेन 5 15
🍜 2 4
```

**Data that comes in pieces.** A character may be cut in the middle of two pieces. With `stream: true` the decoder waits for the rest:

```js run
const bytes = new TextEncoder().encode('é');
const [first, second] = [bytes.slice(0, 1), bytes.slice(1)];

const wrong = new TextDecoder().decode(first) + new TextDecoder().decode(second);
console.log(wrong === 'é');

const decoder = new TextDecoder();
console.log(decoder.decode(first, { stream: true }) + decoder.decode(second));
```

```output
false
é
```

**Bad bytes** become the sign `�`. If you'd rather have an error: `new TextDecoder('utf-8', { fatal: true })`.

## Key points

- **`TextDecoder` can read other encodings** too, like `'windows-1252'` for old files. `TextEncoder` writes only UTF-8.
- **`�` in your text** means: somebody used the wrong encoding.
- **For streams** there are `TextDecoderStream` and `TextEncoderStream`.

## Remember

- Text → bytes: `encode`. Bytes → text: `decode`.
- `text.length` isn't the size in bytes.
