## Definition

**CORS** is how a server tells the browser which other origins may read its answers. Without that permission, the browser blocks the answer.

An **origin** is protocol + host + port: `https://site.dev:443`.

## Example

```js run
const origin = (url) => new URL(url).origin;
const page = 'https://shop.dev/cart';

for (const url of [
  'https://shop.dev/api',
  'https://api.shop.dev',
  'http://shop.dev',
  'https://shop.dev:8080',
]) {
  console.log(url, origin(url) === origin(page) ? 'same origin' : 'cross-origin');
}
```

```output
https://shop.dev/api same origin
https://api.shop.dev cross-origin
http://shop.dev cross-origin
https://shop.dev:8080 cross-origin
```

## How it works

You're logged in at your bank and visit a bad page. Its script could call `bank.com/accounts`, and your browser would send your cookies along. The **same-origin policy** stops the script from _reading_ the answer. CORS is the controlled exception to that rule.

**The server gives the permission** with a header:

```text
Access-Control-Allow-Origin: https://shop.dev
```

**Preflight.** For requests that a simple HTML form couldn't send (for example `PUT`, `DELETE`, or JSON), the browser asks first with an `OPTIONS` request. Only if the answer allows it, the real request is sent:

```text
OPTIONS /orders                                  ← the browser asks
  Origin: https://shop.dev
  Access-Control-Request-Method: PUT

204                                              ← the server answers
  Access-Control-Allow-Origin: https://shop.dev
  Access-Control-Allow-Methods: GET, PUT
  Access-Control-Allow-Headers: Content-Type
  Access-Control-Max-Age: 86400
```

**In your code you only see a `TypeError`.** The details are in the console, not in the error, so that a bad page can't learn anything.

**How do you fix a CORS error?**

1. **On the server:** add the header. That's the real fix.
2. **While developing:** let the dev server pass the requests on (a "proxy"). Then for the browser everything is the same origin.
3. **A foreign API without CORS:** call it from your own backend.

## Key points

- **Not fixable in the frontend.** `mode: 'no-cors'` makes the error go away, but you can't read the answer.
- **CORS protects users, not your API.** Postman and other servers ignore it. You still need login checks.
- **With cookies:** `credentials: 'include'` here, and `Access-Control-Allow-Credentials: true` there. Then `*` isn't allowed as origin.
- **It also applies to** fonts, and to images on a canvas.

## Remember

- The server decides, the browser enforces.
- The fix is a header on the server, or a proxy.
