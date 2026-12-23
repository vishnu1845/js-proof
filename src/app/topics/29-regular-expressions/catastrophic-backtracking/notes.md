## Definition

**Catastrophic backtracking** is when a regex tries millions of ways to match a text and freezes the page. It happens with quantifiers inside quantifiers, like **`(a+)+`**.

If an attacker sends such a text on purpose, it's called **ReDoS**: a denial of service by regex.

## Example

```js run
const slow = /^(a+)+$/;
const steps = (n) => 2 ** n;

console.log(slow.test('a'.repeat(10))); // a match is fast
console.log(slow.test('a'.repeat(10) + '!')); // no match: it tries every way
console.log(`with 30 letters: about ${steps(30).toLocaleString('en-US')} ways`);
```

```output
true
false
with 30 letters: about 1,073,741,824 ways
```

## How it works

When a pattern doesn't fit, the engine goes back and tries another way. In `(a+)+`, the text `aaaa` can be split in many ways: `(aaaa)`, `(aaa)(a)`, `(aa)(aa)`, `(aa)(a)(a)`… Each extra letter **doubles** the number. With 30 letters it's a billion, and your tab hangs.

It's dangerous because it works fine with normal texts. Only a text that _almost_ matches is slow.

**The warning signs:**

| Pattern                | Problem                                         |
| ---------------------- | ----------------------------------------------- |
| `(a+)+`, `(a*)*`       | a quantifier inside a quantifier                |
| `(a\|a)+`, `(\w\|\d)+` | two alternatives match the same thing           |
| `\s*\s*`, `.*.*x`      | two neighbors that can take the same characters |

**How to fix it: only one way to match.**

```js run
const slow = /^(\w+\s?)+$/; // many ways to split a word
const fast = /^\w+(?:\s\w+)*\s?$/; // a space must separate the words

for (const text of ['Monkey D Luffy', 'Monkey!']) {
  console.log(slow.test(text), fast.test(text));
}
const start = performance.now();
fast.test('a'.repeat(5000) + '!');
console.log('fast enough:', performance.now() - start < 100);
```

```output
true true
false false
fast enough: true
```

**Other protection:** limit the length before you test (`text.length < 200`), use a simple check instead of one giant pattern, and don't run patterns that come from users.

## Key points

- **In Node one slow regex stops the whole server,** because there is only one thread.
- **It has taken down big sites,** for example Cloudflare in 2019 and Stack Overflow in 2016.
- **Tools find it:** ESLint plugins like `eslint-plugin-regexp`.
- **For emails:** use a simple pattern and send a confirmation mail. The perfect email regex is long, slow and still wrong.

## Remember

- No quantifier inside a quantifier, if both can match the same text.
- Limit the length of texts from outside.
