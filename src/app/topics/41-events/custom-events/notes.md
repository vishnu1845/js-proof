## Definition

A **custom event** is an event that you invent. You create it with `new CustomEvent(name, { detail })` and send it with `dispatchEvent`.

So parts of a page can talk to each other without knowing each other.

## Example

```js run dom
document.body.innerHTML = '<div id="card"></div>';
const card = document.querySelector('#card');

document.addEventListener('add-to-cart', (event) => {
  console.log('cart gets', event.detail.name, event.detail.price);
});

card.dispatchEvent(
  new CustomEvent('add-to-cart', { bubbles: true, detail: { name: 'Katana', price: 4500 } }),
);
```

```output
cart gets Katana 4500
```

## How it works

Put your data into **`detail`**. And set **`bubbles: true`** if parents should hear it: custom events don't bubble by default.

```js run dom
document.body.innerHTML = '<div><button></button></div>';
const button = document.querySelector('button');
document.querySelector('div').addEventListener('ping', () => console.log('div heard ping'));

button.dispatchEvent(new CustomEvent('ping')); // nobody hears it
button.dispatchEvent(new CustomEvent('ping', { bubbles: true }));
```

```output
div heard ping
```

**`dispatchEvent` is synchronous.** All listeners run before the next line. And it returns `false` if somebody called `preventDefault()`, so listeners can say no:

```js run dom
const dialog = document.createElement('div');

dialog.addEventListener('before-close', (event) => {
  console.log('unsaved changes!');
  event.preventDefault();
});

const allowed = dialog.dispatchEvent(new CustomEvent('before-close', { cancelable: true }));
console.log('may close:', allowed);
```

```output
unsaved changes!
may close: false
```

**Without any element:** `EventTarget` works on its own, also outside the page. That's a small event bus for free:

```js run
class Store extends EventTarget {
  #count = 0;
  add() {
    this.#count++;
    this.dispatchEvent(new CustomEvent('change', { detail: this.#count }));
  }
}

const store = new Store();
store.addEventListener('change', (event) => console.log('count is', event.detail));
store.add();
store.add();
```

```output
count is 1
count is 2
```

## Key points

- **Names:** small letters with a dash or a colon, like `cart:add`, so they don't clash with real events.
- **Web components** use custom events to talk to the outside. They also need `composed: true` to get out of the component.
- **In Angular** an `output()` does this job, in React a [[callback|callback]] prop.
- **Node has its own version:** `EventEmitter`.

## Remember

- `new CustomEvent('name', { detail, bubbles: true })`, then `dispatchEvent`.
- It runs at once, not later.
