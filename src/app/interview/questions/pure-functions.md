## Remember

A **pure function** depends only on its inputs and has no side effects.

## Answer

So the same input always gives the same result, and nothing outside is changed. No network, no random numbers, no change to its arguments. Pure functions are easy to test, safe to cache and easy to reuse. An app still needs side effects, so I keep them at the edges.

## Add this

- A higher-order function takes a function or returns one: `map`, `filter`, `debounce`.
- Pure functions are what make memoization safe.

## Proof

```js run
const addImpure = (list, item) => {
  list.push(item); // changes the list of the caller
  return list;
};
const addPure = (list, item) => [...list, item];

const team = ['Goku'];
console.log(addPure(team, 'Vegeta'), team);
console.log(addImpure(team, 'Vegeta'), team);
```

```output
['Goku', 'Vegeta'] ['Goku']
['Goku', 'Vegeta'] ['Goku', 'Vegeta']
```

## Trap

Forgetting that changing an argument is a side effect. `list.sort()` inside a function changes the array of the caller. Use `list.toSorted()`.

## Follow-ups

### Is a function that logs to the console pure?

Strictly no: logging is a side effect. In practice it is harmless, but a function that calls an API or saves data is a real one.

### Why do React and Redux ask for pure functions?

They compare the old and the new state by reference. If you change the old object, the reference stays the same and the change isn't seen.
