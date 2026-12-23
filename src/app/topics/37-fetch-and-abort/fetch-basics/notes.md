## Definition

The **Fetch API** makes network requests: **`fetch(url)`** gives you a [[promise|promise]] of a **`Response`**, and **`response.json()`** reads the data.

Reading the body also returns a promise. So you need two `await`s: one for the headers, one for the body.

## Example

```js run
const url = 'data:application/json,{"name":"Naruto","rank":"Hokage"}'; // stands for '/api/user'

const response = await fetch(url);
console.log(response.status, response.ok);

const user = await response.json();
console.log(user.name);
```

```output
200 true
Naruto
```

(This page can't reach other servers, so the examples use a `data:` address. Everything else is the same.)

## How it works

`fetch` is ready as soon as the server has answered with status and headers. The body may still be on its way. That's why reading it is async too:

| Method                   | Gives you                    |
| ------------------------ | ---------------------------- |
| `response.json()`        | the parsed JSON              |
| `response.text()`        | text                         |
| `response.blob()`        | a file, for example an image |
| `response.arrayBuffer()` | raw bytes                    |
| `response.body`          | a stream, piece by piece     |

**The body can be read only once:**

```js run
const response = await fetch('data:text/plain,hello');

console.log(await response.text());
try {
  await response.text();
} catch (error) {
  console.log(error.name);
}
```

```output
hello
TypeError
```

If you need it twice, call `response.clone()` before reading, or keep the result in a variable.

**Headers and other information:**

```js run
const response = await fetch('data:application/json,[1,2]');

console.log(response.headers.get('content-type'));
console.log(response.url.slice(0, 5), response.redirected);
```

```output
application/json
data: false
```

**Build URLs with parameters safely** with `URLSearchParams`. It handles spaces and special characters:

```js run
const params = new URLSearchParams({ q: 'ramen & dango', page: 2 });

console.log(`/api/search?${params}`);
```

```output
/api/search?q=ramen+%26+dango&page=2
```

## Key points

- **Two `await`s.** Forgetting the second one gives you a promise instead of data.
- **`fetch` doesn't throw for 404 or 500** (next lesson).
- **Cookies** are sent to your own site automatically. For another origin you need `credentials: 'include'`.
- **No progress for uploads.** For that people still use `XMLHttpRequest`, the old API.
- **Works in Node** too, since version 18.

## Remember

- `const response = await fetch(url)`, then `await response.json()`.
- One body, one reading.
