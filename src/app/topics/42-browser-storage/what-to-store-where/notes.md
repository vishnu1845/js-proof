## Definition

Choose the place by three questions: **Does the server need it? Is it secret? How long should it live?**

The short answer: login → `HttpOnly` cookie, settings → `localStorage`, big data → IndexedDB, everything else → a variable.

## Example

```js run
const places = {
  'login session': 'cookie, HttpOnly',
  'theme and language': 'localStorage',
  'step 2 of a form': 'sessionStorage',
  'offline articles': 'IndexedDB',
  'search filter': 'the URL',
  'open menu': 'a variable',
};

for (const [what, where] of Object.entries(places)) console.log(`${what} → ${where}`);
```

```output
login session → cookie, HttpOnly
theme and language → localStorage
step 2 of a form → sessionStorage
offline articles → IndexedDB
search filter → the URL
open menu → a variable
```

## How it works

|                    | Cookie          | localStorage  | sessionStorage | IndexedDB      |
| ------------------ | --------------- | ------------- | -------------- | -------------- |
| Size               | 4 KB            | 5 MB          | 5 MB           | very big       |
| Sent to the server | yes             | no            | no             | no             |
| Lives              | as you set it   | until deleted | this tab       | until deleted  |
| Type               | text            | text          | text           | objects, files |
| Safe from scripts  | with `HttpOnly` | no            | no             | no             |

**Where does the login token go?** The favorite interview question here. There's no perfect place, so explain both sides:

- **`localStorage`:** easy, but every script on the page can read it. One XSS hole, or one bad npm package, and the token is gone.
- **`HttpOnly` cookie:** scripts can't read it. But the browser sends it by itself, so you must think of CSRF: `SameSite=Lax` or `Strict`.
- **In memory** (a variable): safest from thieves, but gone after a reload. Often combined: a short access token in memory, and a refresh token in an `HttpOnly` cookie.

**Say it like this:** "I'd put it into an `HttpOnly`, `Secure`, `SameSite` cookie, because then JavaScript can't read it, not even after an XSS attack."

**Don't forget the URL.** Filters, search words and the page number belong there. Then a link can be shared, and the back button works:

```js run
const url = new URL('https://shop.dev/list?page=1');
url.searchParams.set('sort', 'price');
url.searchParams.set('page', 2);

console.log(url.search); // in the browser: history.replaceState(null, '', url)
```

```output
?page=2&sort=price
```

## Key points

- **XSS steals everything** that JavaScript can read. Fix XSS first, the storage is only the second wall.
- **In the EU** you need consent for tracking, no matter if it's a cookie or `localStorage`.
- **Delete at logout:** storage, IndexedDB and caches.
- **Never store passwords** in the browser yourself.

## Remember

- Server needs it → cookie. Setting → `localStorage`. Big → IndexedDB. Shareable → URL.
- Token: `HttpOnly` cookie.
