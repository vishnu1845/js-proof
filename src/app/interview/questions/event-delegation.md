## Remember

**Bubbling**: the event goes from the target up through its parents. **Delegation**: one listener on the parent handles all the children.

## Answer

The event starts at the clicked element. In the parent's listener I look at `event.target` to see what was clicked. It needs less memory, and it also works for items that are added later.

## Add this

- The full path has three phases: capturing down, target, bubbling up. Listeners use bubbling unless you pass `{ capture: true }`.
- `event.target` is what was clicked. `event.currentTarget` is where the listener is.

## Proof

```js run dom
document.body.innerHTML = '<ul><li data-id="7"><b>Naruto</b></li></ul>';
const list = document.querySelector('ul');

list.addEventListener('click', (event) => {
  const item = event.target.closest('li');
  if (!item) return;
  console.log(event.target.tagName, event.currentTarget.tagName, item.dataset.id);
});

document.querySelector('b').click();
list.insertAdjacentHTML('beforeend', '<li data-id="8">Sasuke</li>');
list.lastElementChild.click();
```

```output
B UL 7
LI UL 8
```

## Trap

Checking `event.target.tagName === 'LI'`. A click on the `<b>` inside has another target. Use `event.target.closest('li')`.

## Follow-ups

### What is the difference between preventDefault and stopPropagation?

`preventDefault` stops what the browser would do, like following a link. `stopPropagation` stops the event from reaching the parents.

### Which events don't bubble?

For example `focus`, `blur` and `mouseenter`. Use `focusin` and `focusout` for delegation.
