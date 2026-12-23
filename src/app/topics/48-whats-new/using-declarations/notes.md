## Definition

**`using`** declares a variable that **cleans up after itself**. At the end of the block, its method `[Symbol.dispose]()` is called automatically, also when an error happens.

It's part of ES2027. For async cleanup there's **`await using`** with `[Symbol.asyncDispose]()`.

## Example

```js
{
  using file = openFile('scores.txt');
  file.write('Goku 9001');
} // ← file is closed here, always
```

## How it works

Files, connections, timers and locks must be closed again. Until now you needed `try…finally`, and it was easy to forget:

```js run
function openFile(name) {
  console.log('open', name);
  return {
    write: (text) => console.log('write', text),
    close: () => console.log('close', name),
  };
}

const file = openFile('scores.txt');
try {
  file.write('Goku 9001');
} finally {
  file.close();
}
```

```output
open scores.txt
write Goku 9001
close scores.txt
```

**With `using`** the object brings its own cleanup:

```js
function openFile(name) {
  return {
    write: (text) => console.log('write', text),
    [Symbol.dispose]() {
      console.log('close', name);
    },
  };
}

function save() {
  using a = openFile('a.txt');
  using b = openFile('b.txt');
  a.write('1');
} // write 1 → close b.txt → close a.txt
```

**Several of them are closed in reverse order,** like plates on a stack. The last one opened may need the first one.

**Things that don't have `Symbol.dispose`** can be collected in a `DisposableStack`:

```js
using stack = new DisposableStack();
stack.defer(() => clearInterval(id));
stack.adopt(socket, (s) => s.close());
```

## Key points

- **`null` and `undefined` are allowed:** then nothing happens. Practical for optional things.
- **It's like `const`:** you can't assign a new value.
- **Browsers:** Chrome and Firefox have it, others may still miss it. TypeScript (since 5.2) and Babel translate it for all.
- **Other languages have the same:** `with` in Python, `using` in C#, `try (…)` in Java.
- **Node already uses it:** file handles and timers have `Symbol.dispose`.

## Remember

- `using x = …` → cleaned up at the end of the block.
- In reverse order, and also after an error.
