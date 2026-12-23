## Definition

A **typed array** is an array for numbers of exactly one kind, for example **`Uint8Array`** (0 to 255) or **`Float32Array`** (decimals).

It has a fixed length, uses little memory, and is fast for big amounts of numbers.

## Example

```js run
const pixels = new Uint8Array([255, 128, 0]);

console.log(pixels.length, pixels[1]);
console.log(pixels.map((value) => value / 2));
console.log(Array.isArray(pixels));
```

```output
3 128
Uint8Array(3) [127, 64, 0]
false
```

## How it works

| Type                | Bytes | Range                            |
| ------------------- | ----- | -------------------------------- |
| `Uint8Array`        | 1     | 0 … 255                          |
| `Uint8ClampedArray` | 1     | 0 … 255, limited (canvas pixels) |
| `Int16Array`        | 2     | −32,768 … 32,767                 |
| `Int32Array`        | 4     | about ±2 billion                 |
| `Float32Array`      | 4     | decimals, about 7 digits         |
| `Float64Array`      | 8     | the normal JavaScript number     |
| `BigInt64Array`     | 8     | BigInt                           |

`U` means unsigned: no negative numbers.

**What doesn't fit is changed without an error.** Too big starts again at 0, like a kilometer counter:

```js run
const bytes = new Uint8Array(3);
bytes[0] = 256;
bytes[1] = -1;
bytes[2] = 3.9;
console.log([...bytes]);

const clamped = new Uint8ClampedArray([300, -5]);
console.log([...clamped]); // limited, not rolled over
```

```output
[0, 255, 3]
[255, 0]
```

**Most array methods work:** `map`, `filter`, `find`, `slice`, `sort`, `at`. But not the ones that change the length: `push`, `pop`, `splice` don't exist. And `sort()` sorts by number, not as text:

```js run
console.log(new Uint8Array([10, 9, 1]).sort());
console.log(typeof new Uint8Array(1).push);
```

```output
Uint8Array(3) [1, 9, 10]
undefined
```

## Key points

- **`new Uint8Array(3)`** is three zeros, **`new Uint8Array([3])`** is one 3.
- **For normal lists** use normal arrays. Typed arrays are for bytes, pixels, sound, 3D and calculations.
- **`Float32Array` loses digits:** `0.1` becomes `0.10000000149…`.
- **To a normal array:** `[...typed]` or `Array.from(typed)`.

## Remember

- One number type, fixed length, no `push`.
- Too big for the type → it rolls over silently.
