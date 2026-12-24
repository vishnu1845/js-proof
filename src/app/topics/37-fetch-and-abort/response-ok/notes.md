## Definition

`fetch` rejects only when **no answer** comes, for example without internet. An answer with 404 or 500 is still an answer. So check **`response.ok`**, which is `true` for status 200–299.

This is the most asked question about `fetch`.

## Example

```js run
const fakeFetch = async () => new Response('Not here', { status: 404 }); // a server that says 404

const response = await fakeFetch('/api/users/99');
console.log('no error, but ok is', response.ok, response.status);
```

```output
no error, but ok is false 404
```

## How it works

Without the check you go on with an error page, and the crash comes later, at a strange place: `Unexpected token '<'` when `json()` meets HTML.

**So everybody writes a small helper once:**

```js run
async function getJson(url, options) {
  const response = await fetch(url, options);
  if (!response.ok) throw new Error(`HTTP ${response.status} for ${url}`);
  return response.json();
}

console.log(await getJson('data:application/json,{"id":7}'));
```

```output
{id: 7}
```

**Three kinds of failure,** and each needs its own message:

| What happened                   | How you see it                        | Tell the user           |
| ------------------------------- | ------------------------------------- | ----------------------- |
| no internet, CORS, wrong domain | `fetch` rejects with a `TypeError`    | "Check your connection" |
| the server says no              | `response.ok` is `false`              | depends on the status   |
| the answer isn't JSON           | `json()` rejects with a `SyntaxError` | "Something went wrong"  |

```js run
async function explain(request) {
  try {
    const response = await request();
    if (!response.ok) return `server says ${response.status}`;
    await response.json();
    return 'fine';
  } catch (error) {
    return error.name === 'SyntaxError' ? 'not JSON' : 'no connection';
  }
}

console.log(await explain(async () => new Response('{}', { status: 500 })));
console.log(await explain(async () => new Response('<html>')));
console.log(await explain(async () => Promise.reject(new TypeError('Failed to fetch'))));
```

```output
server says 500
not JSON
no connection
```

**The status numbers you should know:** 200 OK, 201 created, 204 no content, 301 moved, 304 not changed, 400 bad request, 401 not logged in, 403 not allowed, 404 not found, 409 conflict, 422 data not valid, 429 too many requests, 500 server error, 503 not available.

## Key points

- **Check `error.name`, not `instanceof SyntaxError`.** In Safari, `response.json()` rejects with another kind of error object that only has the same name.
- **204 has no body.** `response.json()` throws there. Check the status first.
- **The error body is useful:** many APIs send `{ "message": "…" }`. Read it before you throw.
- **401 or 403?** 401: "who are you?". 403: "I know you, but no".
- **`axios` and Angular's `HttpClient`** do throw for 404. That's a real difference to `fetch`.

## Remember

- `fetch` rejects without an answer. For everything else: `if (!response.ok) throw …`.
- Write one helper and use it everywhere.
