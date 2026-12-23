## Definition

A **cookie** is a small text (about 4 KB) that the browser stores and **sends to the server automatically with every request**.

That's what makes it different from `localStorage`, and why logins use cookies.

## Example

```js
document.cookie = 'theme=dark; max-age=31536000; path=/; SameSite=Lax; Secure';
document.cookie = 'lang=en';

console.log(document.cookie); // 'theme=dark; lang=en'
```

(This page isn't allowed to have cookies, so the examples with real cookies can't run here.)

## How it works

`document.cookie` is strange: **writing** sets one cookie and leaves the others. **Reading** gives you all of them as one text, without their attributes. So you take it apart yourself:

```js run
const text = 'theme=dark; lang=en; name=Monkey%20D.%20Luffy'; // like document.cookie

const cookies = Object.fromEntries(
  text.split('; ').map((part) => {
    const i = part.indexOf('=');
    return [part.slice(0, i), decodeURIComponent(part.slice(i + 1))];
  }),
);
console.log(cookies);
```

```output
{theme: 'dark', lang: 'en', name: 'Monkey D. Luffy'}
```

**The attributes decide how safe a cookie is:**

| Attribute                          | Meaning                                                |
| ---------------------------------- | ------------------------------------------------------ |
| `HttpOnly`                         | JavaScript can't read it. Only the server can set this |
| `Secure`                           | only over HTTPS                                        |
| `SameSite=Strict` / `Lax` / `None` | is it sent when another site makes the request?        |
| `Max-Age=3600` or `Expires=…`      | how long. Without it: until the browser is closed      |
| `Path=/`, `Domain=…`               | for which addresses                                    |

**A good login cookie,** set by the server:

```text
Set-Cookie: session=a1b2c3; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=604800
```

- **`HttpOnly`** protects against XSS: a bad script can't read it.
- **`SameSite`** protects against **CSRF**. That's when another website sends a request in your name, and your browser adds your cookies.

**Delete a cookie** by setting it again with `max-age=0` and the same path.

## Key points

- **They cost time:** they go along with every request, also for images. Keep them small.
- **`SameSite=Lax`** is the default in Chrome: sent when the user clicks a link to your site, not with hidden requests.
- **Third-party cookies** (from other sites, for tracking) are blocked in Safari and Firefox.
- **`cookieStore`** is a newer async API: `await cookieStore.get('theme')`.
- **Special characters** need `encodeURIComponent`.

## Remember

- Cookies travel to the server, storage stays in the browser.
- Login: `HttpOnly; Secure; SameSite`.
