## Remember

A single-page app changes the URL with **`history.pushState`** and draws the new page itself. The browser doesn't load anything.

## Answer

The router catches the click on a link and stops the normal loading. It calls `pushState`, so the URL changes, and shows the component that fits the URL. When the user presses Back, the browser fires `popstate`, and the router draws the old page again.

## Add this

- `pushState` adds an entry for the Back button, `replaceState` changes the current one. Neither of them fires `popstate`.
- The server must send `index.html` for every path of the app. Otherwise a reload on `/heroes/7` is a 404.

## Proof

```js run
// The heart of every router: from a URL to a page and its parameters
const routes = { '/': 'Home', '/heroes': 'List', '/heroes/:id': 'Hero' };

function match(path) {
  for (const [route, page] of Object.entries(routes)) {
    const pattern = route.replace(/:(\w+)/g, '(?<$1>[^/]+)');
    const found = path.match(new RegExp(`^${pattern}$`));
    if (found) return `${page} ${JSON.stringify(found.groups ?? {})}`;
  }
  return 'Not found';
}
['/', '/heroes', '/heroes/7', '/villains'].forEach((path) => console.log(path, match(path)));
```

```output
/ Home {}
/heroes List {}
/heroes/7 Hero {"id":"7"}
/villains Not found
```

## Trap

Expecting `popstate` after `pushState`. It fires only when the user (or `history.back()`) moves through the history.

## Follow-ups

### What is the difference to hash routing?

With `/#/heroes`, the part after `#` never goes to the server, so no server setup is needed, and `hashchange` tells you about it. The price: ugly links, and search engines ignore that part.

### SPA, SSR or a static site?

An SPA draws everything in the browser: the first load is slow, then it is quick. With SSR the server sends finished HTML, which is better for search engines and the first view. A static site is built once, before anyone visits. This site is one.

### What does an SPA have to do by itself?

What the browser did on every page load: scroll to the top, set the title, and move the focus so that screen readers notice the new page.
