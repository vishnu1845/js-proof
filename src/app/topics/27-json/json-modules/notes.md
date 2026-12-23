## Definition

You can import a JSON file directly: **`import data from './data.json' with { type: 'json' }`**. You get the parsed value as the default export.

The `with` part is an import attribute from ES2025 (Topic 38).

## Example

```js run
const url = 'data:application/json,{"theme":"dark","sizes":[1,2]}'; // stands for './config.json'

const { default: config } = await import(url, { with: { type: 'json' } });
console.log(config.theme, config.sizes.length);
```

```output
dark 2
```

## How it works

**Import or `fetch`?** That depends on when the data changes:

|              | `import … with`                 | `fetch`                          |
| ------------ | ------------------------------- | -------------------------------- |
| Loaded       | once, before the code runs      | whenever you want                |
| Good for     | configuration, texts, test data | user data, anything that changes |
| Errors       | the module doesn't load         | you handle them                  |
| In the build | becomes part of your bundle     | stays a separate request         |

**Everybody gets the same object.** If one file changes it, all files see the change. Copy it before you edit it:

```js run
const url = 'data:application/json,{"lives":3}';
const load = () => import(url, { with: { type: 'json' } });

const { default: defaults } = await load();
const game = structuredClone(defaults); // my own copy
game.lives = 0;

console.log((await load()).default.lives);
```

```output
3
```

## Key points

- **Only a default export.** `import { theme } from './config.json'` doesn't work in the standard. Some build tools allow it.
- **No secrets:** everything you import ends up in the browser.
- **Big files** make your bundle big. Load them with `fetch` or `import()` when needed.
- **TypeScript** knows the exact type of the JSON with `resolveJsonModule`.

## Remember

- Fixed data → import. Changing data → `fetch`.
- It's shared: clone before you change it.
