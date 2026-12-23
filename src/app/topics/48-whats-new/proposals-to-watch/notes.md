## Definition

A **proposal** is an idea for a new feature. At **stage 3** the design is done and browsers build it. Things can still change, but it will most likely come.

What's below stage 3 is interesting, but don't use it in real projects.

## Example

```js
// Stage 3 (December 2026): load the module now, but run it only when you first use it
import defer * as charts from './charts.js';

button.onclick = () => charts.draw(); // runs charts.js here
```

## How it works

| Stage | Means                              | Should I use it?                      |
| ----- | ---------------------------------- | ------------------------------------- |
| 0–1   | an idea, worth discussing          | no                                    |
| 2     | a first draft                      | no                                    |
| 2.7   | finished design, tests are written | no                                    |
| 3     | browsers build it                  | only with a build tool, and with care |
| 4     | done                               | yes, when your browsers have it       |

**To watch at stage 3** (December 2026):

| Proposal             | Idea                                                              |
| -------------------- | ----------------------------------------------------------------- |
| `import defer`       | load early, run late: a faster start                              |
| `import source`      | get a module without running it (for WebAssembly)                 |
| **Await dictionary** | `Promise.allKeyed({ user, posts })`: wait for several, with names |

**Still at stage 2.7: decorators.** Yes, the `@Component` of Angular! Angular uses them through TypeScript, which translates them. In browsers they don't exist yet:

```js
@logged
class Shop {}
```

**The names for "wait for several"** are easy to write yourself already:

```js run
async function allKeyed(promises) {
  const entries = await Promise.all(
    Object.entries(promises).map(async ([key, promise]) => [key, await promise]),
  );
  return Object.fromEntries(entries);
}

const { user, posts } = await allKeyed({
  user: Promise.resolve('Nami'),
  posts: Promise.resolve([1, 2, 3]),
});
console.log(user, posts.length);
```

```output
Nami 3
```

## Key points

- **Where to look:** github.com/tc39/proposals for the list, MDN and caniuse.com for browsers.
- **Proposals can go back or be stopped.** The pipeline operator `|>` has been waiting for years, records and tuples (`#{ }`) were withdrawn.
- **A good answer in an interview:** "I follow the [[tc39|TC39]] list. At the moment I'm looking forward to …", and then name one with a reason.

## Remember

- Stage 4 = done, stage 3 = being built, below = just ideas.
- Check first if your browsers have it.
