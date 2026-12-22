## Remember

A **memory leak** is memory you don't need any more, but something still points to it.

## Answer

The garbage collector removes only what can't be reached any more. The usual leaks are listeners and timers that are never removed, a cache that only grows, and removed DOM elements that a variable still points to. I find them with heap snapshots in DevTools.

## Add this

- The algorithm is called mark and sweep: start at the roots, mark what can be reached, remove the rest. Two objects that only point at each other are no problem.
- One `AbortController` can remove many listeners: pass its `signal` to `addEventListener`.

## Proof

```js run
const target = new EventTarget();
const controller = new AbortController();
let calls = 0;

target.addEventListener('ping', () => calls++, { signal: controller.signal });
target.addEventListener('ping', () => calls++, { signal: controller.signal });

target.dispatchEvent(new Event('ping'));
controller.abort(); // removes both listeners
target.dispatchEvent(new Event('ping'));
console.log(calls);
```

```output
2
```

## Trap

"JavaScript cleans up by itself, so there are no leaks." It only removes what nobody can reach. A forgotten `setInterval` can be reached forever.

## Follow-ups

### How do you find a leak?

Take a heap snapshot, use the feature a few times, take another one, and compare. What grows each time is the suspect. "Retainers" shows who holds it.

### When do you use a WeakMap?

To attach data to an object I don't own, like a DOM element. When the element is gone, the entry can go too.
