## Definition

**`preventDefault()`** stops what the **browser** would do, like following a link or sending a form. **`stopPropagation()`** stops the event from reaching **other elements**.

They have nothing to do with each other. Often people use one when they need the other.

## Example

```js run dom
document.body.innerHTML = '<div><input type="checkbox"></div>';
const box = document.querySelector('input');

document.querySelector('div').addEventListener('click', () => console.log('div hears it'));
box.addEventListener('click', (event) => event.preventDefault());

box.click();
console.log('checked:', box.checked); // the browser didn't check it
```

```output
div hears it
checked: false
```

## How it works

| Event                 | Default action                    |
| --------------------- | --------------------------------- |
| `click` on a link     | go to the page                    |
| `click` on a checkbox | check it                          |
| `submit`              | send the form and load a new page |
| `keydown`             | write the letter                  |
| `dragover`            | don't allow a drop                |
| `wheel`, `touchmove`  | scroll                            |

**The one you'll write most:** a form that sends its data with JavaScript:

```js run dom
document.body.innerHTML = '<form><input name="hero" value="Tanjiro"><button>Send</button></form>';
const form = document.querySelector('form');

form.addEventListener('submit', (event) => {
  event.preventDefault(); // no page reload
  console.log('send', new FormData(form).get('hero'));
});

form.dispatchEvent(new Event('submit', { cancelable: true })); // like pressing Enter
```

```output
send Tanjiro
```

**Did somebody prevent it?** `defaultPrevented` tells you. That's better than `stopPropagation`, because everybody still hears the event:

```js run dom
document.body.innerHTML = '<div><button>Menu</button></div>';

document.querySelector('button').addEventListener('click', (event) => event.preventDefault());
document.querySelector('div').addEventListener('click', (event) => {
  console.log(event.defaultPrevented ? 'already handled' : 'I do it');
});

document.querySelector('button').click();
```

```output
already handled
```

**Not everything can be prevented.** `event.cancelable` says if it works. In a `passive` listener it's ignored.

## Key points

- **`return false`** works only for `onclick="…"` and `element.onclick`, not in `addEventListener`.
- **Call it early,** before any `await`.
- **Don't take away what users need:** blocking paste, right click or zoom annoys people and hurts accessibility.
- **A button in a form sends it.** If it shouldn't, write `type="button"`.

## Remember

- `preventDefault`: the browser doesn't act. `stopPropagation`: parents don't hear.
- `submit` + `preventDefault` + `FormData` is the everyday trio.
