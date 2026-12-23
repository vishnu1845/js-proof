## Definition

A **race condition** is when the result depends on which request finishes first.

In a search box, the slow answer for "na" can arrive after the answer for "naruto" and replace it.

The fix: **cancel the old request** before you start a new one.

## Example

```js run
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const search = async (text) => {
  await wait(text === 'na' ? 20 : 5); // the short word takes longer
  return `results for ${text}`;
};

let shown = '';
const onInput = async (text) => (shown = await search(text));

onInput('na');
onInput('naruto');
await wait(50);
console.log(shown); // wrong!
```

```output
results for na
```

## How it works

Both requests are correct. Only the order is wrong, and it happens only sometimes, on slow networks. That makes it hard to find.

**Way 1: abort the old one.** The best way, because it also saves work:

```js
let controller;

async function onInput(text) {
  controller?.abort(); // stop the previous request
  controller = new AbortController();
  try {
    const response = await fetch(`/search?q=${encodeURIComponent(text)}`, {
      signal: controller.signal,
    });
    show(await response.json());
  } catch (error) {
    if (error.name !== 'AbortError') showError(error);
  }
}
```

**Way 2: ignore old answers.** Works with everything, also when you can't cancel. Each call gets a number, and only the newest one may show its result:

```js run
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const search = async (text) => {
  await wait(text === 'na' ? 20 : 5);
  return `results for ${text}`;
};

let shown = '';
let latest = 0;
async function onInput(text) {
  const id = ++latest;
  const result = await search(text);
  if (id !== latest) return; // a newer request has started
  shown = result;
}

onInput('na');
onInput('naruto');
await wait(50);
console.log(shown);
```

```output
results for naruto
```

**Debounce isn't enough.** It makes fewer requests, but two of them can still overlap. A good search box has both.

## Key points

- **RxJS `switchMap`** does exactly this: a new value cancels the old request.
- **Libraries like TanStack Query** handle it for you.
- **Other places with the same problem:** switching tabs quickly, opening item A and then B, changing a filter.
- **To test it,** make the first request slower on purpose.

## Remember

- The last request must win, not the last answer.
- Abort the old one, or compare a number.
