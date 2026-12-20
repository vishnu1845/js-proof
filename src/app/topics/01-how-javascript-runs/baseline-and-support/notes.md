## Definition

**Baseline** tells you whether a web feature works in all the major browsers: Chrome (desktop and Android), Edge, Firefox (desktop and Android) and Safari (macOS and iOS). A feature is **Newly available** once all of them support it, and **Widely available** 30 months after that, when it's safe for almost every site. Before that, it has **Limited availability**. You'll see Baseline badges on MDN pages and on JSProof lessons.

## Example

The quickest check is in code: test whether the feature exists before you use it (feature detection). All three are Baseline features, so every current browser says yes:

```js run
console.log('groupBy' in Object);
console.log(typeof structuredClone);
console.log(typeof Array.prototype.findLast);
```

```output
true
function
function
```

## How it works

"It's in ES2024" doesn't tell you whether your users' browsers have it. Baseline does: it tracks when each feature became available in **every** core browser, using data from the `web-features` project (the same data behind MDN's compatibility tables).

Features that became Newly available in the same year form that year's set: "Baseline 2023", "Baseline 2024", and so on. A rule many teams use: **Widely available** features need no second thought; **Newly available** ones are fine if your users keep their browsers up to date; **Limited availability** needs a fallback.

A fallback can be as simple as checking first and using older code when the feature is missing:

```js run
function lastItem(list) {
  return typeof list.at === 'function' ? list.at(-1) : list[list.length - 1];
}

console.log(lastItem(['Naruto', 'Sasuke', 'Sakura']));
```

```output
Sakura
```

Two tools fill gaps in older browsers: a **polyfill** adds a missing function or object (you can write `at()` yourself, see Practice); a **transpiler** (TypeScript, Babel, esbuild) rewrites new **syntax** like `?.` into older code. Syntax can't be polyfilled, because the old engine can't even read the file.

Where to check a feature:

- **MDN:** the Baseline badge at the top of each page and the browser compatibility table at the bottom.
- **caniuse.com:** support by browser version, with usage percentages.
- **webstatus.dev:** Baseline status for every web feature.

## Key points

- **Core browsers:** Chrome, Edge, Firefox and Safari, on desktop and mobile.
- **Newly available:** works in all of them now. **Widely available:** 30 months later. **Limited:** not everywhere yet.
- **Feature-detect** (`'groupBy' in Object`, `typeof fetch`) instead of checking browser names.
- **Polyfill** missing functions; **transpile** new syntax.
- **ES year ≠ support:** a feature can be in an old edition and still be missing in some browser, or ship before its edition is published.

## Remember

- Baseline answers "can I use this?": Newly available = every core browser; Widely available = 30 months later.
- Feature-detect and add a fallback for anything not Widely available.
