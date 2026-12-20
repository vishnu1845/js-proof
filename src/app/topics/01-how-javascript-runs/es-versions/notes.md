## Definition

An **ECMAScript edition** is one release of the [[ecmascript]] standard. **ES5** (2009) was the standard for years. **ES2015**, also called **ES6**, was the biggest update ever: `let`, `const`, arrow functions, classes, modules, promises. Since then there has been a new, smaller edition **every year**, named after its year: ES2016, ES2017, … ES2026. ES2027 is being written now.

## Example

A few features and the edition that added each one. Every engine today runs all of them:

```js run
console.log([1, 2, 3].includes(2)); // ES2016
console.log(2 ** 10); // ES2016
console.log(Object.entries({ hero: 'Goku', power: 9001 })); // ES2017
console.log(null ?? 'default'); // ES2020
console.log(['a', 'b', 'c'].at(-1)); // ES2022
console.log([3, 1, 2].toSorted()); // ES2023
console.log(new Set([1, 2]).union(new Set([2, 3]))); // ES2025
```

```output
true
1024
[['hero', 'Goku'], ['power', 9001]]
default
c
[1, 2, 3]
Set(3) {1, 2, 3}
```

## How it works

Each year, the proposals that reached Stage 4 are collected into that year's edition (previous lesson). So an edition is a **snapshot**: "everything finished by early this year". It's not a release you install. Engines add features one by one, often before the edition is published.

The big milestones:

| Edition              | Highlights                                                                            |
| -------------------- | ------------------------------------------------------------------------------------- |
| ES3 (1999)           | The JavaScript of the early web                                                       |
| ES5 (2009)           | Strict mode, `JSON`, `forEach` / `map` / `filter`, getters and setters                |
| ES2015 (ES6)         | `let` / `const`, arrows, classes, modules, promises, `Map` / `Set`, template literals |
| ES2017               | `async` / `await`, `Object.entries`                                                   |
| ES2020               | `?.`, `??`, `BigInt`, `globalThis`                                                    |
| ES2022               | Top-level `await`, `#private` fields, `.at()`                                         |
| ES2024               | `Object.groupBy`, `Promise.withResolvers`                                             |
| ES2025               | Set methods (`union`, `intersection`…), iterator helpers                              |
| ES2026               | `Error.isError`, `Math.sumPrecise`, `Array.fromAsync`, `Map.prototype.getOrInsert`    |
| ES2027 (in progress) | `Temporal` (dates), `using` (resource cleanup)                                        |

There was no ES4: it was abandoned in 2008 after years of disagreement, which is why the numbers jump from ES3 to ES5.

## Key points

- **ES6 = ES2015.** After that, editions are named by year only.
- **Yearly and small:** a few finished features each year, no big-bang releases.
- **Shipping isn't publishing:** browsers often ship a feature before its edition is out, and an old browser may lack features from an old edition. To know what you can use, check [[baseline|Baseline]], not the year.
- **Tools bridge the gap:** TypeScript, Babel or esbuild can rewrite new syntax for older targets; a [[polyfill|polyfill]] adds a missing function.
- **Temporal and `using` are ES2027,** not ES2026. JSProof checks every year against [[tc39|TC39]]'s list of finished proposals.

## Remember

- ES5 (2009) → ES2015 (= ES6, the big one) → a new edition every year.
- An edition is a yearly snapshot of finished features; Baseline says what you can actually use.
