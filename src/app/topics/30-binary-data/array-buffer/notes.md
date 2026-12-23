## Definition

An **`ArrayBuffer`** is a block of raw bytes in memory. You can't read it directly: you need a **view**, like a typed array or a `DataView`.

You meet it with files, images, audio, WebSockets and encryption.

## Example

```js run
const buffer = new ArrayBuffer(4); // 4 bytes, all 0
const bytes = new Uint8Array(buffer); // a view on them

bytes[0] = 255;
bytes[1] = 7;

console.log(buffer.byteLength);
console.log([...bytes]);
```

```output
4
[255, 7, 0, 0]
```

## How it works

One byte has 8 bits and can hold a number from 0 to 255. The buffer is only the memory. The view decides how to read it: as single bytes, as pairs, as decimals.

**Several views can share one buffer.** They see the same bytes, only in a different way:

```js run
const buffer = new ArrayBuffer(2);
const bytes = new Uint8Array(buffer);
const number = new Uint16Array(buffer); // 2 bytes = 1 number

bytes[0] = 1;
bytes[1] = 1;
console.log(number[0]); // 1 + 256

number[0] = 0;
console.log([...bytes]); // changed too
```

```output
257
[0, 0]
```

**Copy or view?** `buffer.slice(0, 2)` copies bytes. `new Uint8Array(buffer, 0, 2)` is only a window on the same memory:

```js run
const bytes = new Uint8Array([1, 2, 3, 4]);
const copy = bytes.slice(0, 2);
const window = bytes.subarray(0, 2);

bytes[0] = 99;
console.log(copy[0], window[0]);
```

```output
1 99
```

**Giving it away:** when you send a buffer to a worker as "transferable", it isn't copied but moved. It's then empty on your side (Topic 43).

## Key points

- **Fixed size** by default. Since ES2024 you can make one that grows: `new ArrayBuffer(8, { maxByteLength: 16 })`.
- **Where you get one:** `await response.arrayBuffer()`, `await file.arrayBuffer()`.
- **In Node** the [[class|class]] `Buffer` is a `Uint8Array` with extra methods.
- **`subarray` shares, `slice` copies.** Mixing them up is a classic bug.

## Remember

- Buffer = memory. View = the way to read it.
- Many views, one memory.
