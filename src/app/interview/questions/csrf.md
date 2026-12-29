## Remember

**CSRF**: another site makes your browser send a request, and the browser adds your cookie by itself.

## Answer

I'm logged in to my bank, then I open a bad page. It sends a form to the bank, and my cookie goes with it. The defense: `SameSite` cookies, which are not sent with requests from other sites, and a secret token in every form. The bad page can't read that token.

## Add this

- `SameSite=Lax` still sends the cookie when a person follows a link. So a `GET` must never change anything.
- A login token in the `Authorization` header is safe from CSRF, because the browser never adds it by itself. But a script (XSS) may be able to steal it.

## Proof

```js run
const session = { cookie: 'naruto-is-logged-in', token: 'k7x9' };

function transferMoney({ cookie, token }) {
  if (cookie !== session.cookie) return '401 please log in';
  if (token !== session.token) return '403 wrong token';
  return '200 money sent';
}

// The browser adds the cookie, no matter which page sends the request
const cookie = 'naruto-is-logged-in';
console.log('my page:', transferMoney({ cookie, token: 'k7x9' }));
console.log('bad page:', transferMoney({ cookie }));
```

```output
my page: 200 money sent
bad page: 403 wrong token
```

## Trap

"CORS protects me from CSRF." CORS stops the other page from **reading** the answer. A simple form still arrives at the server, and the money is gone.

## Follow-ups

### What is the difference between XSS and CSRF?

With XSS, bad code runs **inside** your page and can do everything you can. With CSRF, the bad code is on another page and only uses your cookie. XSS also breaks every CSRF defense, because it can read the token.

### Does HttpOnly help against CSRF?

No. `HttpOnly` hides the cookie from JavaScript, which helps against stealing it. The browser still sends it. `SameSite` is the flag for CSRF.
