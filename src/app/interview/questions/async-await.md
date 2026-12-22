## Remember

**`async`/`await`** is a cleaner way to use promises: async code reads like normal code.

## Answer

An `async` function always returns a promise. `await` pauses only that function until the promise settles, and other code goes on. Errors are caught with normal `try/catch`. If two calls don't need each other, I start both and wait with `Promise.all`.

## Add this

- `await` works on the top level of a module, not in a classic script.
- `return fetchUser()` inside `try` skips the `catch`. Write `return await fetchUser()` there.

## Proof

```js run
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
async function load(name, ms) {
  console.log('start', name);
  await wait(ms);
  console.log('end', name);
}

await load('A', 20);
await load('B', 10);
console.log('now together');
await Promise.all([load('C', 40), load('D', 10)]);
```

```output
start A
end A
start B
end B
now together
start C
start D
end D
end C
```

## Trap

Two `await`s below each other for calls that don't depend on each other. It works, but the user waits twice as long. Interviewers love this one.

## Follow-ups

### Does await block the thread?

No. It pauses the function and gives the thread back. The rest of the function runs later as a microtask.

### How do you use await in a loop?

`for...of` with `await` goes one by one. For all at once: `await Promise.all(list.map(load))`. For many items, limit how many run together.
