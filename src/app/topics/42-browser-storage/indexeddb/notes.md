## Definition

**IndexedDB** is a real database in the browser: for a lot of data, also objects and files, and everything is async.

Use it for offline apps and big data. Because its API is old and long, almost everybody uses a small library like **`idb`**.

## Example

```js
import { openDB } from 'idb';

const db = await openDB('shop', 1, {
  upgrade(db) {
    db.createObjectStore('orders', { keyPath: 'id' });
  },
});

await db.put('orders', { id: 7, dish: 'Ramen', time: new Date() });
console.log(await db.get('orders', 7));
```

## How it works

(This page has no access to a database, so the examples here are to read.)

| Word         | Means                                        |
| ------------ | -------------------------------------------- |
| database     | has a name and a version number              |
| object store | like a table, but for objects                |
| key          | the unique id of an object                   |
| index        | finds objects by another property quickly    |
| transaction  | several steps that all work, or none of them |

**The structure can only change in `upgrade`.** It runs when the version number gets higher. So for a new store you go from version 1 to 2.

**Without a library** it works with events, because it's older than [[promise|promises]]:

```js
const request = indexedDB.open('shop', 1);

request.onupgradeneeded = () => request.result.createObjectStore('orders', { keyPath: 'id' });
request.onerror = () => console.error(request.error);
request.onsuccess = () => {
  const store = request.result.transaction('orders', 'readwrite').objectStore('orders');
  store.put({ id: 7, dish: 'Ramen' });
};
```

**Turning such a request into a promise** is a short helper. It's the heart of the `idb` library:

```js run
const toPromise = (request) =>
  new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });

// A fake request, that answers a bit later
const request = { result: { id: 7, dish: 'Ramen' } };
setTimeout(() => request.onsuccess(), 5);

console.log(await toPromise(request));
```

```output
{id: 7, dish: 'Ramen'}
```

## Key points

- **It stores more than JSON:** dates, `Map`, `Set`, files and binary data (structured clone).
- **Lots of space:** often gigabytes. `navigator.storage.estimate()` tells you how much.
- **The browser may delete it** when the disk is full. `navigator.storage.persist()` asks it not to.
- **Don't `await` other things inside a transaction** (like a `fetch`). It closes itself when it has nothing to do.
- **Works in workers,** so your page stays fast.

## Remember

- Big, async, stores objects and files.
- Use the `idb` library.
