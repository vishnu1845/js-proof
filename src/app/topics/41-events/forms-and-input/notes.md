## Definition

**`input`** fires on every change while the user types. **`change`** fires when they're done with the field. **`submit`** fires when the form is sent, by button or by Enter.

`FormData` reads all fields of a form at once.

## Example

```js run dom
document.body.innerHTML = `
  <form>
    <input name="name" value="Nezuko">
    <input name="age" type="number" value="12">
    <button>Save</button>
  </form>`;

document.querySelector('form').addEventListener('submit', (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.currentTarget));
  console.log(data);
});
// like pressing Enter in a field
document.querySelector('form').dispatchEvent(new Event('submit', { cancelable: true }));
```

```output
{name: 'Nezuko', age: '12'}
```

## How it works

**All values are text,** also from a number field. Convert them yourself: `Number(data.age)` or `input.valueAsNumber`.

**Listen to `submit` on the form,** not to `click` on the button. Then Enter works too, and the browser checks `required`, `type="email"` and so on first:

```js run dom
document.body.innerHTML =
  '<form><input name="email" type="email" required><button>Go</button></form>';
const form = document.querySelector('form');
form.addEventListener('invalid', (e) => console.log('not valid:', e.target.name), {
  capture: true,
});

console.log(form.checkValidity()); // the browser does this before every submit
form.elements.email.value = 'nami@sea.jp';
console.log(form.checkValidity());
```

```output
not valid: email
false
true
```

**Checkboxes and lists.** An unchecked box isn't in the data at all, and several fields with the same name need `getAll`:

```js run dom
document.body.innerHTML = `
  <form>
    <input type="checkbox" name="skill" value="sword" checked>
    <input type="checkbox" name="skill" value="magic">
    <input type="checkbox" name="skill" value="cooking" checked>
    <input type="checkbox" name="news">
  </form>`;
const data = new FormData(document.querySelector('form'));

console.log(data.getAll('skill'));
console.log(data.has('news'));
```

```output
['sword', 'cooking']
false
```

**Your own check:** `input.setCustomValidity('Name is taken')` makes the field invalid until you set it to `''` again.

## Key points

- **A field needs a `name`** to be in `FormData`. An `id` isn't enough.
- **Setting `input.value` from code** fires no `input` event.
- **`requestSubmit()`** acts like the button. `form.submit()` skips the check and the event.
- **Checks in the browser are for comfort.** The server must check again.
- **Files:** send the `FormData` directly with `fetch`, and don't set `Content-Type` yourself.

## Remember

- Typing → `input`, done → `change`, send → `submit` on the form.
- `Object.fromEntries(new FormData(form))`, and all values are text.
