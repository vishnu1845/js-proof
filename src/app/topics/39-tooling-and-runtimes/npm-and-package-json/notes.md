## Definition

**npm** installs packages: code from other people. The file **`package.json`** describes your project: its name, its **scripts**, and which packages it needs.

The exact versions are in **`package-lock.json`**. Both files belong in Git, `node_modules` doesn't.

## Example

```json
{
  "name": "ramen-shop",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "test": "vitest"
  },
  "dependencies": { "date-fns": "^4.1.0" },
  "devDependencies": { "vite": "^7.0.0", "vitest": "^4.0.0" }
}
```

## How it works

| Command                 | What it does                                           |
| ----------------------- | ------------------------------------------------------ |
| `npm install`           | installs everything from `package.json`                |
| `npm install date-fns`  | adds a package                                         |
| `npm install -D vitest` | adds one that you only need for development            |
| `npm run dev`           | runs a script                                          |
| `npm ci`                | installs **exactly** the lock file. For servers and CI |
| `npx prettier .`        | runs a tool without a script                           |

**The version number: `4.1.2`** means major.minor.patch (**SemVer**):

- **major:** something old doesn't work any more
- **minor:** something new, the old still works
- **patch:** only a bug fix

**What do `^` and `~` allow?**

```js run
const parse = (version) => version.split('.').map(Number);

function fits(range, version) {
  const [major, minor, patch] = parse(range.slice(1));
  const [a, b, c] = parse(version);
  if (a !== major) return false;
  if (range[0] === '~') return b === minor && c >= patch;
  return b > minor || (b === minor && c >= patch); // ^
}

console.log(fits('^4.1.0', '4.9.0'), fits('^4.1.0', '5.0.0'));
console.log(fits('~4.1.0', '4.1.9'), fits('~4.1.0', '4.2.0'));
```

```output
true false
true false
```

(For versions below 1.0.0, `^` is stricter.)

**Why the lock file?** `^4.1.0` can be another version next month. The lock file makes sure that everybody gets the same one.

## Key points

- **`"type": "module"`** turns on `import`/`export` for `.js` files in Node.
- **`dependencies` or `devDependencies`?** Does your running program need it, or only you while developing?
- **Every package is trust.** Look at downloads, age and the last update. `npm audit` shows known problems.
- **Alternatives:** `pnpm` and `yarn` use the same `package.json`. Never mix them in one project.

## Remember

- `package.json` = what I want. Lock file = what I got.
- `^` minor and patch, `~` only patch.
