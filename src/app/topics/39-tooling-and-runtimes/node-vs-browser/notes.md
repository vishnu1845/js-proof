## Definition

The **language** is the same in both. The **environment** isn't: a browser has `window` and `document`, **Node.js** has files, processes and a network server.

The name for the [[global-object|global object]] that works everywhere is **`globalThis`**.

## Example

```js run
const where =
  typeof document !== 'undefined'
    ? 'browser page'
    : typeof process !== 'undefined'
      ? 'Node'
      : 'worker';

console.log(where); // these examples run in a worker
console.log(typeof globalThis.setTimeout, typeof globalThis.document);
```

```output
worker
function undefined
```

## How it works

|               | Browser                             | Node.js                                     |
| ------------- | ----------------------------------- | ------------------------------------------- |
| Global object | `window` (`self` in a worker)       | `global`                                    |
| Only here     | `document`, `localStorage`, `alert` | `process`, `Buffer`, `node:fs`, `node:http` |
| Files         | only those the user chooses         | everything the user account can read        |
| Modules       | ES modules                          | ES modules and CommonJS                     |
| Version       | many different ones                 | you choose it                               |
| Safety        | strictly locked                     | full access                                 |

**In both:** `fetch`, `URL`, `console`, timers, `structuredClone`, `AbortController`, `crypto`, `TextEncoder`, `Blob`, streams. That list grows every year, so code can be shared more and more.

**Node in ten lines:** a web server that sends JSON.

```js
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const menu = await readFile('menu.json', 'utf8');

createServer((request, response) => {
  response.setHeader('Content-Type', 'application/json');
  response.end(menu);
}).listen(3000);
```

**Why is Node good for servers, with only one thread?** Because a server mostly **waits**: for the database, for files, for other servers. While one request waits, the next one is handled. It's bad for heavy calculations: they block everybody.

**Other runtimes:** **Deno** (TypeScript built in, permissions like `--allow-read`) and **Bun** (very fast start, bundler and tests built in). Both can run most npm packages.

## Key points

- **The famous error `window is not defined`** comes from code that runs on the server (SSR). Check with `typeof window !== 'undefined'`, or run it only in the browser (`ngOnInit` isn't enough, use `afterNextRender` in Angular, `useEffect` in React).
- **`setTimeout` returns a number** in the browser, and an object in Node.
- **`process.env.API_KEY`** holds secrets in Node. In the browser there are no secrets.

## Remember

- Same language, other tools.
- `globalThis` works everywhere.
