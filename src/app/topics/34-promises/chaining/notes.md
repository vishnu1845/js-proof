## Definition

Every `then` returns a **new [[promise|promise]]**, settled by what its callback does: **return a value** and the new promise fulfils with it; **return a promise** and the new promise waits for it and takes its result; **throw** and the new promise rejects. Linking `then`s this way is a **promise chain**: each step gets the previous step's result.

## Example

```js run
const fetchNinja = (name) =>
  new Promise((resolve) => setTimeout(() => resolve({ name, teamId: 7 }), 10));
const fetchTeam = (id) =>
  new Promise((resolve) => setTimeout(() => resolve({ id, members: 3 }), 10));

fetchNinja('Sakura')
  .then((ninja) => {
    console.log('step 1:', ninja.name);
    return fetchTeam(ninja.teamId); // a promise: the chain waits for it
  })
  .then((team) => {
    console.log('step 2: team', team.id);
    return team.members; // a plain value: passed on straight away
  })
  .then((members) => console.log('step 3:', members, 'members'));
```

```output
step 1: Sakura
step 2: team 7
step 3: 3 members
```

## How it works

The key is **`return`**. When a `then` callback returns a promise, the chain **flattens** it: the next step gets the promise's **result**, not the promise. That's why chains stay flat instead of nesting.

Forgetting `return` is the most common bug. The step still starts the work, but the chain doesn't wait for it, and the next step gets `undefined`:

```js run
const save = (item) => new Promise((resolve) => setTimeout(() => resolve(`saved ${item}`), 10));

Promise.resolve('scroll')
  .then((item) => {
    save(item); // ✗ no return: the chain doesn't wait
  })
  .then((result) => console.log('without return:', result));

Promise.resolve('scroll')
  .then((item) => save(item)) // ✓ arrow function returns it
  .then((result) => console.log('with return:', result));
```

```output
without return: undefined
with return: saved scroll
```

**Nesting** `then` inside `then` works but brings back the pyramid. Nest only when a later step needs values from several earlier steps, or (better) use `async`/`await`, where every value is just a variable.

Chains are **one-way**: calling `then` twice on the **same** promise creates two separate branches, each getting the same value. That's different from a chain, where each step gets the previous step's result.

## Key points

- **`then` returns a new promise** settled by its callback.
- **Return a value:** the next step gets it. **Return a promise:** the next step waits and gets its result.
- **Throw:** the chain rejects (next lesson).
- **Always `return`** inside `then` callbacks, or the chain stops waiting.
- **Keep chains flat;** nest only when you need earlier values (or use `await`).
- **Two `then`s on one promise** are branches, not a chain.

## Remember

- Whatever a `then` callback returns is what the next `then` receives.
- Return the promise, or the chain won't wait for it.
