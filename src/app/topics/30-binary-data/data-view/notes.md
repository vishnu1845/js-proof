## Definition

A **`DataView`** reads and writes numbers of any type at any position in a buffer. You also choose the **byte order**.

Use it for file formats and network protocols, where different kinds of numbers stand next to each other.

## Example

```js run
const view = new DataView(new ArrayBuffer(7));

view.setUint8(0, 5); // 1 byte at position 0
view.setUint16(1, 1000); // 2 bytes at position 1
view.setFloat32(3, 1.5); // 4 bytes at position 3

console.log(view.getUint8(0), view.getUint16(1), view.getFloat32(3));
```

```output
5 1000 1.5
```

## How it works

A typed array has one type for everything. A real file is mixed: first two bytes for the version, then four for the size, and so on. A `DataView` has a method for each type, and the first argument is the position.

**Byte order (endianness).** The number 1000 needs two bytes: 3 and 232 (3 × 256 + 232). Which one comes first?

- **Big-endian:** the big part first: `03 E8`. Used in networks and many file formats.
- **Little-endian:** the small part first: `E8 03`. Used inside almost all processors today.

```js run
const buffer = new ArrayBuffer(4);
const view = new DataView(buffer);

view.setUint16(0, 1000); // big-endian is the default
view.setUint16(2, 1000, true); // true = little-endian

console.log([...new Uint8Array(buffer)]);
console.log(view.getUint16(2), view.getUint16(2, true)); // wrong and right
```

```output
[3, 232, 232, 3]
59395 1000
```

Read with the wrong order and you get a wrong number without any error.

**A real example:** the start of a PNG image. The width and height are at position 16 and 20, as 32-bit numbers:

```js
const view = new DataView(await file.arrayBuffer());
const width = view.getUint32(16);
const height = view.getUint32(20);
```

## Key points

- **Typed arrays use the order of the processor,** `DataView` uses the one you choose. For files and networks take `DataView`.
- **Reading past the end** throws a `RangeError`.
- **Look into the description of the format** for the byte order. Guessing doesn't work.

## Remember

- `getUint16(position, littleEndian)`.
- Default is big-endian; `true` is little-endian.
