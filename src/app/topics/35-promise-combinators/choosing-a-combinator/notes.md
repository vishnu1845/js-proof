## Definition

**`all`**: I need every result. **`allSettled`**: I want a report of each. **`any`**: one success is enough. **`race`**: the first to finish decides.

A **combinator** is a function that takes several [[promise|promises]] and gives you one.

## Example

```js run
const ok = (ms, value) => new Promise((resolve) => setTimeout(resolve, ms, value));
const bad = (ms, text) => new Promise((_, reject) => setTimeout(reject, ms, new Error(text)));
const list = () => [bad(5, 'A failed'), ok(10, 'B'), ok(15, 'C')];

const show = (e) => `rejected: ${e.message}`;
console.log('all       ', await Promise.all(list()).catch(show));
console.log(
  'allSettled',
  (await Promise.allSettled(list())).map((r) => r.status),
);
console.log('any       ', await Promise.any(list()).catch(show));
console.log('race      ', await Promise.race(list()).catch(show));
```

```output
all        rejected: A failed
allSettled ['rejected', 'fulfilled', 'fulfilled']
any        B
race       rejected: A failed
```

## How it works

|              | Fulfilled when               | Rejected when             | Empty list    |
| ------------ | ---------------------------- | ------------------------- | ------------- |
| `all`        | all succeed                  | one fails                 | `[]`          |
| `allSettled` | all are finished             | never                     | `[]`          |
| `any`        | one succeeds                 | all fail                  | rejects       |
| `race`       | the first to finish succeeds | the first to finish fails | waits forever |

**Real cases:**

- A page needs the user **and** the orders → `all`
- Upload 10 photos, show which ones failed → `allSettled`
- Ask two servers for the same file → `any`
- Give up after 5 seconds → `race`, or `AbortSignal.timeout` for `fetch`

**They can be mixed.** This page needs the user, but can live without the ads:

```js run
const loadUser = async () => 'Nami';
const loadAds = async () => {
  throw new Error('ad server down');
};

const [user, ads] = await Promise.all([loadUser(), loadAds().catch(() => [])]);

console.log(user, ads);
```

```output
Nami []
```

A small `catch` on one promise turns it into "nice to have", and `Promise.all` stays simple.

## Key points

- **None of them cancels** the promises that are left over.
- **None of them starts anything.** The work starts when you call the function that returns the promise.
- **All four accept plain values** and any iterable.
- **Most of the time you want `all`.** Say in an interview when you would _not_ use it.

## Remember

- `all` = and, `any` = or, `race` = first, `allSettled` = report.
- Optional call? Give it its own `catch` inside `all`.
