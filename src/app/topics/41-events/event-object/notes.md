## Definition

The **event object** is the first argument of your listener. It tells you what happened, where, and how.

Every event has `type`, `target` and `preventDefault()`. Clicks also have positions, keyboard events have `key`.

## Example

```js run dom
document.body.innerHTML = '<button id="save">Save</button>';

document.querySelector('#save').addEventListener('click', (event) => {
  console.log(event.type, event.target.id);
  console.log(event instanceof MouseEvent);
});

document.querySelector('#save').click();
```

```output
click save
true
```

## How it works

| Part                                             | Meaning                                  |
| ------------------------------------------------ | ---------------------------------------- |
| `event.type`                                     | `'click'`, `'input'`, …                  |
| `event.target`                                   | the element where it happened            |
| `event.currentTarget`                            | the element with this listener           |
| `event.key`                                      | which key: `'Enter'`, `'a'`              |
| `event.clientX`, `clientY`                       | position in the window                   |
| `event.ctrlKey`, `shiftKey`, `altKey`, `metaKey` | was this key held down?                  |
| `event.isTrusted`                                | `true` for a real user, `false` for code |
| `event.timeStamp`                                | when it happened                         |

**`isTrusted` shows if it was a real person:**

```js run dom
document.body.innerHTML = '<button>Vote</button>';
const button = document.querySelector('button');

button.addEventListener('click', (event) => console.log('trusted:', event.isTrusted));
button.click(); // made by code
```

```output
trusted: false
```

**`currentTarget` is empty after the listener has finished.** If you need it after an `await`, save it first:

```js run dom
document.body.innerHTML = '<button id="buy">Buy</button>';
const button = document.querySelector('button');

button.addEventListener('click', async (event) => {
  const { currentTarget } = event; // save it now
  await null;
  console.log(event.currentTarget, currentTarget.id);
});
button.click();
```

```output
null buy
```

## Key points

- **Take only what you need:** `({ key }) => …` is short and clear.
- **`preventDefault()` after an `await` is too late.** Call it before.
- **Old code** uses `event.keyCode` and `event.which`. Use `event.key`.
- **Never trust `isTrusted` for security.** Check important things on the server.

## Remember

- `type`, `target`, `key`: what, where, which key.
- Save `currentTarget` before an `await`.
