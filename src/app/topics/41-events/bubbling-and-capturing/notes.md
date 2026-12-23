## Definition

**Bubbling**: the event goes from the target **up** through its parents. **Capturing**: it goes from the top **down** to the target.

Capturing comes first, then the target, then bubbling. Listeners use the bubbling phase, unless you ask for `capture`.

## Example

```js run dom
document.body.innerHTML = '<div id="card"><button id="buy">Buy</button></div>';
const listen = (id) => document.getElementById(id).addEventListener('click', () => console.log(id));

listen('card');
listen('buy');

document.getElementById('buy').click();
```

```output
buy
card
```

## How it works

One click makes a trip in three phases:

```text
1. capturing:  window → document → body → card
2. target:     button
3. bubbling:   card → body → document → window
```

With `{ capture: true }` your listener runs on the way down, so the parent comes first:

```js run dom
document.body.innerHTML = '<div><button>Buy</button></div>';
const div = document.querySelector('div');
const button = document.querySelector('button');

div.addEventListener('click', () => console.log('div, bubbling'));
div.addEventListener('click', () => console.log('div, capturing'), { capture: true });
button.addEventListener('click', () => console.log('button'));

button.click();
```

```output
div, capturing
button
div, bubbling
```

**`stopPropagation()`** ends the trip: the next elements don't hear about it. All listeners on the _same_ element still run. `stopImmediatePropagation()` stops those too:

```js run dom
document.body.innerHTML = '<div><button>Buy</button></div>';
const button = document.querySelector('button');

document.querySelector('div').addEventListener('click', () => console.log('never'));
button.addEventListener('click', (event) => {
  event.stopPropagation();
  console.log('first');
});
button.addEventListener('click', () => console.log('second'));

button.click();
```

```output
first
second
```

**Not all events bubble.** `focus`, `blur`, `mouseenter`, `mouseleave` and `load` don't. Use `focusin` and `focusout`, or `capture`, if a parent wants to know.

## Key points

- **Bubbling makes delegation possible** (two lessons further).
- **Avoid `stopPropagation`.** It breaks others who listen higher up, like "click outside closes the menu" or analytics.
- **`capture`** is for special cases: see an event before everybody else, or hear events that don't bubble.

## Remember

- Down (capturing), target, up (bubbling). Default: up.
- `stopPropagation` stops the trip, not the default action.
