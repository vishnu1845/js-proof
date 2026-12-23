## Definition

To send data, give `fetch` a second argument with **`method`**, **`headers`** and **`body`**. For JSON you turn the object into text yourself and set the `Content-Type`.

The body is always text, a form or bytes, never a plain object.

## Example

```js run
const request = new Request('https://api.site.dev/heroes', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name: 'Gohan', power: 80 }),
});

console.log(request.method, request.headers.get('content-type'));
console.log(await request.text());
```

```output
POST application/json
{"name":"Gohan","power":80}
```

(`new Request(…)` takes the same arguments as `fetch` but doesn't send anything. Good for looking at it.)

## How it works

**What happens if you forget `JSON.stringify`?** The object becomes text in the worst way:

```js run
const request = new Request('https://api.site.dev', { method: 'POST', body: { name: 'Gohan' } });

console.log(await request.text());
```

```output
[object Object]
```

**The methods:**

| Method   | For                     | Body       |
| -------- | ----------------------- | ---------- |
| `GET`    | read                    | no         |
| `POST`   | create, or do something | yes        |
| `PUT`    | replace the whole thing | yes        |
| `PATCH`  | change a part           | yes        |
| `DELETE` | delete                  | usually no |

`GET`, `PUT` and `DELETE` can be repeated without harm (**idempotent**). `POST` can't: two times "pay" means paid twice.

**Forms and files:** give the `FormData` directly, and don't set the `Content-Type`. The browser must add a "boundary" to it, and only it knows which one:

```js run
const form = new FormData();
form.append('name', 'Trunks');
form.append('photo', new Blob(['…'], { type: 'image/png' }), 'trunks.png');

const request = new Request('https://api.site.dev', { method: 'POST', body: form });
console.log(request.headers.get('content-type').startsWith('multipart/form-data; boundary='));
```

```output
true
```

**A login token** goes into a header: `Authorization: 'Bearer ' + token`.

**When the page closes:** `keepalive: true` lets a small request finish, for example for analytics.

## Key points

- **`body` with `GET`** throws a `TypeError`. Put the data into the URL.
- **Disable the button while sending,** or impatient users send twice.
- **Never send passwords in the URL.** URLs end up in logs.
- **Check what you really sent** in the network tab under "Payload".

## Remember

- `method`, `headers`, `body: JSON.stringify(data)`.
- `FormData`: no `Content-Type` by hand.
