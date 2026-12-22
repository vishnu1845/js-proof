## Remember

**`localStorage`** stays, **`sessionStorage`** ends with the tab, and **cookies** are small and go to the server.

## Answer

All tabs of the site share `localStorage`, but `sessionStorage` belongs to one tab. Both hold about 5 MB of text and never go to the server. A cookie holds about 4 KB. For big or structured data there is IndexedDB. Login tokens belong in an `HttpOnly` cookie, because JavaScript can't read it.

## Add this

- `localStorage` holds about 5 MB per site and a cookie about 4 KB. Both store only text, so use JSON.
- `localStorage` is synchronous: big reads and writes block the page. And it can throw, when it is full or blocked.

## Proof

```js run
const memory = new Map();
const storage = {
  setItem: (key, value) => memory.set(key, String(value)), // storage saves only text
  getItem: (key) => memory.get(key) ?? null,
};

storage.setItem('hero', { name: 'Goku' });
console.log(storage.getItem('hero'));

storage.setItem('hero', JSON.stringify({ name: 'Goku' }));
console.log(JSON.parse(storage.getItem('hero')).name, storage.getItem('missing'));
```

```output
[object Object]
Goku null
```

## Trap

Saving a login token in `localStorage`. Any script on the page can read it, so one XSS bug gives the account away.

## Follow-ups

### How do two tabs talk to each other?

The `storage` event fires in the other tabs when `localStorage` changes. `BroadcastChannel` is made for it.

### Which cookie flags should you know?

`HttpOnly`: not readable by JavaScript. `Secure`: only over HTTPS. `SameSite`: not sent with most requests from other sites, which helps against CSRF.
