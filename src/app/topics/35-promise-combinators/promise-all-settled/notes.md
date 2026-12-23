## Definition

**`Promise.allSettled`** waits until every [[promise|promise]] is finished, good or bad, and tells you what happened to each one.

It never rejects because of a failed promise. You get one object per promise, with a `status`.

## Example

```js run
const results = await Promise.allSettled([
  Promise.resolve('photo 1'),
  Promise.reject(new Error('too big')),
]);

console.log(results[0]);
console.log(results[1].status, results[1].reason.message);
```

```output
{status: 'fulfilled', value: 'photo 1'}
rejected too big
```

## How it works

Each result has one of two shapes:

| Status | Shape                            |
| ------ | -------------------------------- |
| worked | `{ status: 'fulfilled', value }` |
| failed | `{ status: 'rejected', reason }` |

`reason` is the error. Check `status` before you read `value`.

**Use it when the calls don't need each other:** uploading ten photos, loading widgets of a dashboard, sending a list of mails. Nine good uploads shouldn't be lost because the tenth failed:

```js run
const upload = async (name) => {
  if (name.endsWith('.exe')) throw new Error(`${name} is not a photo`);
  return `${name} saved`;
};

const files = ['naruto.png', 'virus.exe', 'luffy.png'];
const results = await Promise.allSettled(files.map(upload));

const saved = results.filter((r) => r.status === 'fulfilled').map((r) => r.value);
const errors = results.filter((r) => r.status === 'rejected').map((r) => r.reason.message);

console.log(saved);
console.log(errors);
```

```output
['naruto.png saved', 'luffy.png saved']
['virus.exe is not a photo']
```

**The order is the order of the list,** so `results[i]` belongs to `files[i]`:

```js run
const ids = [1, 2, 3];
const load = (id) => (id === 2 ? Promise.reject(new Error('404')) : Promise.resolve(`user ${id}`));

const results = await Promise.allSettled(ids.map(load));
results.forEach((r, i) => console.log(ids[i], r.status));
```

```output
1 fulfilled
2 rejected
3 fulfilled
```

## Key points

- **Never rejects** because of its promises, so a `try/catch` around it doesn't catch their errors. Look at `status`.
- **Don't forget the failed ones.** Nobody warns you: at least log each `reason`.
- **It waits for the slowest,** also when others have failed long before.
- **Before ES2020:** `Promise.all(list.map((p) => p.catch((error) => error)))` did a similar job.

## Remember

- `all`: one failure ends it. `allSettled`: you get a report for each.
- `{ status, value }` or `{ status, reason }`.
