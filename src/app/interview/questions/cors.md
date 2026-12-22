## Remember

**CORS** is how a server tells the browser which other origins may read its answers.

## Answer

By default a page can't read answers from another origin: that is the same-origin policy. An origin is protocol, host and port. The server gives permission with the `Access-Control-Allow-Origin` header. So a CORS error is fixed on the server, not in the frontend code.

## Add this

- For requests like `PUT`, `DELETE` or `application/json`, the browser first asks with an `OPTIONS` request. That is the preflight.
- Cookies are sent only with `credentials: 'include'`, and then the server must name the origin. `*` is not allowed.

## Proof

```js run
const origin = (url) => new URL(url).origin;
const page = 'https://shop.example/cart';

for (const url of [
  'https://shop.example/api',
  'http://shop.example/api',
  'https://api.shop.example/',
  'https://shop.example:8443/',
]) {
  console.log(origin(url), origin(url) === origin(page) ? 'same' : 'cross');
}
```

```output
https://shop.example same
http://shop.example cross
https://api.shop.example cross
https://shop.example:8443 cross
```

## Trap

"CORS protects my API." It protects users in a browser. Postman, curl and other servers don't care about it, so the API still needs its own login checks.

## Follow-ups

### Does the server get the request when CORS blocks it?

For simple requests yes: it is only the answer that the page can't read. With a failed preflight the real request is never sent.

### How do you work around it in development?

With a proxy of the dev server: the browser talks to your own origin, and the proxy talks to the API.
