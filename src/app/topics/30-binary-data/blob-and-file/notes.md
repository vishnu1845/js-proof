## Definition

A **`Blob`** is a piece of data with a type, like a file without a name. A **`File`** is a `Blob` with a name.

An **object URL** gives it an address, so an `<img>` or a link can use it. You get a `File` from `<input type="file">` or from drag and drop.

## Example

```js run
const file = new File(['name,power\nGoku,9001'], 'heroes.csv', { type: 'text/csv' });

console.log(file.name, file.size, file.type);
console.log(await file.text());
```

```output
heroes.csv 20 text/csv
name,power
Goku,9001
```

## How it works

**Reading:** `await blob.text()`, `await blob.arrayBuffer()`, `await blob.bytes()` or `blob.stream()` for big ones. The old `FileReader` isn't needed any more.

**Only the first bytes?** `slice` costs almost nothing, because nothing is copied. So you can check what a file really is. The ending of the name can lie:

```js run
const png = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 0, 0]);
const file = new File([png], 'photo.jpg', { type: 'image/jpeg' });

const start = new Uint8Array(await file.slice(0, 4).arrayBuffer());
console.log(String.fromCharCode(...start.slice(1)));
```

```output
PNG
```

**Show a picture before the upload:**

```js
input.addEventListener('change', () => {
  const [file] = input.files;
  const url = URL.createObjectURL(file);
  image.src = url;
  image.onload = () => URL.revokeObjectURL(url); // free the memory
});
```

**Let the user download something** that you made in the browser:

```js
const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
const link = document.createElement('a');
link.href = URL.createObjectURL(blob);
link.download = 'backup.json';
link.click();
```

**Sending it:** `fetch(url, { method: 'POST', body: file })`, or put it into a `FormData`.

## Key points

- **Always revoke object URLs.** Until then the file stays in memory.
- **`file.type` comes from the file ending,** not from the content. The server must check again.
- **Limit the size** before you read: `file.size > 5_000_000`.
- **A page can't open files on its own.** The user must choose them.

## Remember

- `Blob` = data + type, `File` = `Blob` + name.
- `createObjectURL` and `revokeObjectURL` belong together.
