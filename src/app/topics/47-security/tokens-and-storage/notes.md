## Definition

A **token** proves who you are, like a key. Whoever has it, is you. So keep it where scripts can't read it: in an **`HttpOnly`, `Secure`, `SameSite` cookie**.

In `localStorage`, any script on the page can steal it.

## Example

```text
Set-Cookie: session=8f3a…; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=1209600
```

## How it works

**The two dangers go in different directions:**

|                             | XSS (a script steals it) | CSRF (another site uses it) |
| --------------------------- | ------------------------ | --------------------------- |
| `localStorage`              | **open**                 | safe                        |
| normal cookie               | **open**                 | **open**                    |
| `HttpOnly; SameSite` cookie | can't be read            | mostly closed               |
| variable in memory          | hard to get              | safe                        |

**With an `HttpOnly` cookie an XSS attack is still bad:** the script can send requests in your name while you're on the page. But it can't take the key home and use it for weeks.

**A common pattern for apps:** a short access token (5–15 minutes) in memory, and a long refresh token in an `HttpOnly` cookie. If the page reloads, the app gets a new access token.

**A JWT isn't secret.** Everybody can read what's inside, but nobody can change it without breaking the signature:

```js run
const token = 'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiI3IiwiZXhwIjoxNzk4NzYxNjAwfQ.c2lnbmF0dXJl';

const decode = (part) => JSON.parse(atob(part.replaceAll('-', '+').replaceAll('_', '/')));
const payload = decode(token.split('.')[1]);
console.log(payload);
console.log(new Date(payload.exp * 1000).toISOString()); // exp is in seconds
```

```output
{sub: '7', exp: 1798761600}
2027-01-01T00:00:00.000Z
```

So the frontend can show the user name from it. But **only the server** may decide about rights, because only it can check the signature.

## Key points

- **`localStorage` isn't "wrong",** it's a decision. Many apps do it. You should be able to say what the risk is.
- **Never put tokens into the URL.** They end up in the history and in logs.
- **Never put API keys of other services into the frontend.** Everybody can read your JavaScript. Call them from your server.
- **Logout** must also end the session on the server.
- **CSRF, second wall:** a CSRF token, or checking the `Origin` header.

## Remember

- `HttpOnly; Secure; SameSite`.
- JWT: readable by all, changeable by none.
