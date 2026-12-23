## Definition

**`postMessage`** sends data to a worker, another window or an iframe. The data is **copied** with the structured clone algorithm, the same as **`structuredClone()`**.

Big buffers can also be **transferred**: moved instead of copied.

## Example

```js run
const { port1, port2 } = new MessageChannel(); // a private line between two sides
const received = new Promise((resolve) => (port2.onmessage = (event) => resolve(event.data)));

const user = { name: 'Nami', born: new Date(0), tags: new Set(['navigator']) };
port1.postMessage(user);
user.name = 'changed later';

const copy = await received;
console.log(copy.name, copy.born instanceof Date, copy.tags.has('navigator'));
port1.close();
```

```output
Nami true true
```

## How it works

**What can be sent?**

| Works                                       | Doesn't work       |
| ------------------------------------------- | ------------------ |
| objects, arrays, text, numbers, BigInt      | functions          |
| `Date`, `Map`, `Set`, `RegExp`, errors      | DOM elements       |
| `ArrayBuffer`, typed arrays, `Blob`, `File` | symbols, `WeakMap` |
| objects that point to themselves            | promises           |

Something that doesn't work throws a `DataCloneError`. And an object of your own [[class|class]] arrives as a plain object, without its methods:

```js run
class Hero {
  constructor(name) {
    this.name = name;
  }
  greet() {
    return `I am ${this.name}`;
  }
}

const copy = structuredClone(new Hero('Goku'));
console.log(copy.name, typeof copy.greet, copy instanceof Hero);

try {
  structuredClone({ run: () => {} });
} catch (error) {
  console.log(error.name);
}
```

```output
Goku undefined false
DataCloneError
```

**Transfer:** copying 100 MB takes time. With the second argument the memory is handed over instead. After that it's empty on your side:

```js run
const buffer = new ArrayBuffer(1000);
const moved = structuredClone(buffer, { transfer: [buffer] }); // like worker.postMessage(buffer, [buffer])

console.log(moved.byteLength, buffer.byteLength);
```

```output
1000 0
```

**Messages between windows and iframes: always check the sender.** Every page can send you a message:

```js
iframe.contentWindow.postMessage({ type: 'login' }, 'https://pay.site.dev'); // never '*' for secrets

window.addEventListener('message', (event) => {
  if (event.origin !== 'https://pay.site.dev') return; // who is it?
  handle(event.data);
});
```

## Key points

- **The other side gets a copy.** Changes don't come back.
- **Send small messages.** Copying a huge object blocks both sides for a moment.
- **`SharedArrayBuffer`** is real shared memory. It needs special server headers and is rare.

## Remember

- `postMessage` copies like `structuredClone`: no functions, no DOM.
- For big buffers: transfer. For windows: check `event.origin`.
