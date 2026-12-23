## Definition

**ES2026** is the edition of June 2026. It brings small helpers for everyday problems: **`map.getOrInsert`**, **`Math.sumPrecise`**, `Array.fromAsync`, `Iterator.concat`, Base64 for `Uint8Array`, and `Error.isError`.

## Example

```js run
const words = ['ramen', 'rice', 'dango'];
const byLetter = new Map();

for (const word of words) byLetter.getOrInsert(word[0], []).push(word);
console.log(byLetter);
console.log(0.1 + 0.2 + 0.3, Math.sumPrecise([0.1, 0.2, 0.3]));
```

```output
Map(2) {'r' => ['ramen', 'rice'], 'd' => ['dango']}
0.6000000000000001 0.6
```

## How it works

| New                                 | What it does                                             |
| ----------------------------------- | -------------------------------------------------------- |
| `map.getOrInsert(key, value)`       | gives the value, or adds this one first                  |
| `map.getOrInsertComputed(key, fn)`  | the same, but calculates it only when needed             |
| `Math.sumPrecise(list)`             | adds decimals without collecting errors                  |
| `Array.fromAsync(source)`           | like `Array.from`, and waits for promises                |
| `Iterator.concat(a, b)`             | one after the other, without a new array                 |
| `bytes.toBase64()`, `bytes.toHex()` | bytes as text, and back                                  |
| `Error.isError(x)`                  | is it a real error? Also from another iframe             |
| `JSON.parse` with `context.source`  | the original text of a number, so big numbers stay exact |

**Before and after:** counting and grouping with a `Map` needed three lines every time:

```js run
const map = new Map();

// Before
if (!map.has('a')) map.set('a', []);
map.get('a').push(1);

// ES2026
map.getOrInsert('a', []).push(2);
console.log(map.get('a'));
```

```output
[1, 2]
```

**`Math.sumPrecise`** adds all numbers exactly and rounds only once at the end. It doesn't change how JavaScript stores decimals: `0.1 + 0.2` is still `0.30000000000000004`.

**Big numbers in JSON** lose their last digits. The new third argument shows you the original text:

```js run
const text = '{"id":12345678901234567890}';

console.log(JSON.parse(text).id);
const exact = JSON.parse(text, (key, value, { source }) => (key === 'id' ? BigInt(source) : value));
console.log(exact.id);
```

```output
12345678901234567000
12345678901234567890n
```

## Key points

- **Are they in all browsers?** Most are, but not in versions from before 2025. Check on MDN under "[[baseline|Baseline]]", or test it: `if ('getOrInsert' in Map.prototype)`.
- **`getOrInsert` with a new array** creates the array every time, also when it isn't needed. For expensive values take `getOrInsertComputed`.
- **`Error.isError`** was still missing in some browsers in 2026.

## Remember

- The star of ES2026: `map.getOrInsert(key, [])`.
- Money: better whole paise or cents than decimals, also with `sumPrecise`.
