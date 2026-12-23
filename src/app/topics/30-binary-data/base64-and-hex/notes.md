## Definition

**Base64** and **hex** are ways to write bytes as normal text, for example for JSON or a URL. They are **not encryption**: everybody can read them back.

Since ES2026 a `Uint8Array` can do it itself: `toBase64()`, `toHex()`, and back with `fromBase64` and `fromHex`.

## Example

```js run
const bytes = new TextEncoder().encode('Goku');

console.log(bytes.toHex());
console.log(bytes.toBase64());
console.log(new TextDecoder().decode(Uint8Array.fromBase64('R29rdQ==')));
```

```output
476f6b75
R29rdQ==
Goku
```

## How it works

- **Hex:** each byte becomes two signs from 0–9 and a–f. Easy to read, but twice as long. Used for hashes and colors.
- **Base64:** three bytes become four signs. About a third longer. Used for images in CSS, mail attachments and tokens.

**For URLs** there's a version without `+`, `/` and `=`:

```js run
const bytes = new Uint8Array([251, 255, 190]);

console.log(bytes.toBase64());
console.log(bytes.toBase64({ alphabet: 'base64url', omitPadding: true }));
```

```output
+/++
-_--
```

**The old way: `btoa` and `atob`.** They only know characters up to 255 and fail with everything else:

```js run
console.log(btoa('Goku'));
try {
  btoa('悟空');
} catch (error) {
  console.log(error.name);
}
console.log(new TextEncoder().encode('悟空').toBase64()); // the right way
```

```output
R29rdQ==
InvalidCharacterError
5oKf56m6
```

**A JWT** (login token) has three Base64url parts. You can read the middle one in the browser. So never put a secret in there:

```js run
const payload = 'eyJ1c2VyIjoiTmFtaSIsInJvbGUiOiJhZG1pbiJ9';
const bytes = Uint8Array.fromBase64(payload, { alphabet: 'base64url' });

console.log(JSON.parse(new TextDecoder().decode(bytes)));
```

```output
{user: 'Nami', role: 'admin'}
```

## Key points

- **Base64 hides nothing.** For secrets you need real encryption.
- **Images as Base64** in CSS or HTML are bigger and can't be cached on their own. Fine for tiny icons only.
- **Support:** in current browsers since 2025. For older ones use a small helper, like the one in the exercise.

## Remember

- `toHex` / `fromHex`, `toBase64` / `fromBase64`.
- Encoding isn't encryption.
