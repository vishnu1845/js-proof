## Definition

**ECMAScript** is the official standard that defines the JavaScript language. It is published by Ecma International as **ECMA-262**, with a new edition every year. **TC39** is the Ecma committee that develops it: browser makers, companies and invited experts. Every new feature goes through the same stages, from Stage 0 (an idea) to Stage 4 (finished), before it becomes part of the standard.

## Example

`Object.groupBy` and `Promise.withResolvers` went through all the stages and were finished for ES2024. Every current engine has them:

```js run
const names = ['Goku', 'Gohan', 'Luffy'];
const byLetter = Object.groupBy(names, (name) => name[0]);

console.log(byLetter.G);
console.log(typeof Promise.withResolvers);
```

```output
['Goku', 'Gohan']
function
```

## How it works

A proposal moves forward one stage at a time, and only when the committee agrees:

| Stage | Meaning                                     | Needs                                             |
| ----- | ------------------------------------------- | ------------------------------------------------- |
| 0     | An idea, not yet looked at by the committee | Nothing                                           |
| 1     | The committee explores the problem          | A champion, a description, a public repo          |
| 2     | A preferred design, still allowed to change | A first draft of the spec text                    |
| 2.7   | The design is done; now it gets tested      | Complete spec text, reviewed                      |
| 3     | Recommended for engines to ship             | Tests (Test262) and pre-implementation experience |
| 4     | Finished: joins the next yearly edition     | Two engines passing the tests, real-world use     |

So there are six stages, counting Stage 0 (the idea) and Stage 2.7 (a newer step between design and shipping, just for testing). Stage 4 proposals are collected each year and approved by Ecma as that year's edition: ES2024, ES2025, ES2026, and so on.

Engines often ship a feature at Stage 3, before the edition that includes it is published. That's why "is it in ES2026?" and "can I use it?" are two different questions. The second one is answered by [[baseline|Baseline]] (the last lesson of this topic).

You can follow it all in public: every proposal has a GitHub repository under `github.com/tc39`, and the list of finished ones says which edition each joined.

## Key points

- **ECMAScript = the standard, JavaScript = the language everyone uses.** ECMA-262 defines the language; ECMA-402 defines the `Intl` APIs.
- **TC39 decides by consensus**, in public meetings, with notes on GitHub.
- **Stages:** 0 idea → 1 explore → 2 draft → 2.7 test → 3 ship → 4 finished.
- **Stage 3 is when browsers start shipping**; Stage 4 needs two compatible implementations.
- **Test262** is the official test suite every engine runs to check it follows the spec.
- **Web APIs are not TC39:** `fetch`, the DOM and timers come from WHATWG and W3C.

## Remember

- ECMAScript is the standard; TC39 writes it; a new edition every year.
- Stage 4 = finished = in the next yearly edition. Shipping in browsers often starts at Stage 3.
