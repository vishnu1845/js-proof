## Definition

To store an object, turn it into text with **`JSON.stringify`**, and back with **`JSON.parse`**.

What you read may be missing, broken or from an old version of your app. So always check it and have a **default value** ready.

## Example

```js run dom
const cart = [{ id: 1, name: 'Ramen', count: 2 }];

localStorage.setItem('cart', JSON.stringify(cart));
const saved = JSON.parse(localStorage.getItem('cart') ?? '[]');

console.log(saved[0].name, saved.length);
```

```output
Ramen 1
```

## How it works

**A small wrapper** saves you from writing the same checks everywhere:

```js run dom
const store = {
  get(key, fallback = null) {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
      return fallback; // broken JSON, or no access
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false; // full, or no access
    }
  },
};

localStorage.setItem('settings', '{broken');
console.log(store.get('settings', { theme: 'light' }));
console.log(store.set('settings', { theme: 'dark' }), store.get('settings'));
```

```output
{theme: 'light'}
true {theme: 'dark'}
```

`JSON.parse(null)` gives `null`, so a missing key also ends at the default.

**Think of the next version.** In half a year your object looks different, but the old one is still in the browsers of your users. Put a version number into it:

```js run dom
function load() {
  const data = JSON.parse(localStorage.getItem('app') ?? 'null');
  if (data?.version === 2) return data;
  if (data?.version === 1) return { version: 2, items: data.list, theme: 'light' };
  return { version: 2, items: [], theme: 'light' };
}

localStorage.setItem('app', '{"version":1,"list":["Goku"]}');
console.log(load());
```

```output
{version: 2, items: ['Goku'], theme: 'light'}
```

**JSON loses things:** a `Date` becomes text, `undefined` and functions disappear, a `Map` becomes `{}` (Topic 27).

## Key points

- **Use a prefix** for your keys, like `myapp:cart`. Other apps on the same origin use the same storage.
- **Save not on every key press.** Debounce it.
- **An expiry date** isn't built in. Store the time with the value (see the exercise).
- **`localStorage.clear()`** deletes everything of the origin, also things that aren't yours.

## Remember

- `stringify` in, `parse` out, `try` around it.
- Always have a default.
