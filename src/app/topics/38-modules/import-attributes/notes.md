## Definition

**Import attributes** tell the engine what kind of file you import: `import data from './data.json' with { type: 'json' }`.

They came with ES2025, and the most important use is importing JSON.

## Example

```js run
const json = 'data:application/json,{"name":"Luffy","crew":10}';

const { default: captain } = await import(json, { with: { type: 'json' } });

console.log(captain.name, captain.crew);
```

```output
Luffy 10
```

## How it works

In your project it looks like this, with no `fetch` and no `JSON.parse`:

```js
import config from './config.json' with { type: 'json' };
console.log(config.theme);
```

**Why do we have to say it?** Security. The browser trusts the answer of the server, not the ending of the file. If somebody else's server sent JavaScript instead of JSON, an import without `with` would run it. With `type: 'json'` it's an error instead:

```js run
const code = 'data:text/javascript,console.log("I run!")';

try {
  await import(code, { with: { type: 'json' } });
} catch {
  console.log('blocked, and the code did not run');
}
```

```output
blocked, and the code did not run
```

**JSON has only a default export.** There are no named imports, and the object is shared by everybody who imports it.

**CSS works in some browsers** with `type: 'css'`: you get a `CSSStyleSheet`. That's part of the web, not of JavaScript, and not every browser has it.

## Key points

- **`with`, not `assert`.** The old word `assert` was tried first and has been removed.
- **Old browsers:** a build tool handles JSON imports for you, often without the attribute.
- **For data that changes,** use `fetch`. An import is loaded only once.
- **In Node** the attribute is needed for JSON imports.

## Remember

- `import data from './x.json' with { type: 'json' }`.
- It's there for security: data must never run as code.
