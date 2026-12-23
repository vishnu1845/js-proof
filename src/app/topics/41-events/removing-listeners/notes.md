## Definition

**`removeEventListener`** needs exactly the same function that you added. Easier is a **`signal`**: one `abort()` removes many listeners at once.

Listeners that stay behind keep their data in memory and react to things that no longer exist.

## Example

```js run dom
document.body.innerHTML = '<button>Attack</button>';
const button = document.querySelector('button');
const controller = new AbortController();
const { signal } = controller;

button.addEventListener('click', () => console.log('hit'), { signal });
button.addEventListener('click', () => console.log('sound'), { signal });

button.click();
controller.abort(); // both are gone
button.click();
```

```output
hit
sound
```

## How it works

**The classic mistake:** an [[arrow-function|arrow function]] written twice is two different functions, so nothing is removed. The same with `bind`:

```js run dom
document.body.innerHTML = '<button>Hi</button>';
const button = document.querySelector('button');

button.addEventListener('click', () => console.log('still here'));
button.removeEventListener('click', () => console.log('still here')); // another function!
button.click();

const hello = () => console.log('hello');
button.addEventListener('click', hello);
button.removeEventListener('click', hello); // the same one: works
button.click(); // no hello, only the first listener again
```

```output
still here
still here
```

**`capture` must match too.** A listener with `{ capture: true }` is removed only with `{ capture: true }`.

**When do you have to remove?**

- Listeners on `window`, `document` or anything that lives longer than your component: **yes, always**.
- Listeners on an element that you remove from the page: no. If nothing points to the element, it goes away together with its listeners.

In frameworks, do it when the component is destroyed: `DestroyRef.onDestroy` in Angular, the returned function of `useEffect` in React.

## Key points

- **`signal` is the modern way.** The same signal can also cancel a `fetch`.
- **`once: true`** for listeners that are needed only one time.
- **An aborted signal stays aborted.** Make a new controller for the next round.
- **In Chrome DevTools** `getEventListeners(element)` shows what's still there.

## Remember

- Same function, same `capture`, or it isn't removed.
- One `AbortController` per component: `abort()` and everything is clean.
