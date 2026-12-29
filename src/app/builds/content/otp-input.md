## Task

Write `createOtp(root, onComplete)` for the four boxes of a login code. The focus moves by itself, and a pasted code fills all boxes.

## Rules

- Typing a digit moves the focus to the next box. Anything that is not a digit is removed.
- `Backspace` in an empty box goes back and empties the box before it.
- Pasting `12 34` in any box fills all boxes from the first one. Everything that is not a digit is ignored.
- When all four boxes are full, `onComplete` is called with the code as text: `'0123'`.

## Ask first

- **Only digits?** Yes.
- **Is the code a number?** No, text. As a number, `0123` loses its zero.

## HTML

```html
<div class="otp" role="group" aria-label="Login code">
  <input inputmode="numeric" autocomplete="one-time-code" aria-label="Digit 1" />
  <input inputmode="numeric" aria-label="Digit 2" />
  <input inputmode="numeric" aria-label="Digit 3" />
  <input inputmode="numeric" aria-label="Digit 4" />
</div>
<p id="answer">Type or paste 4 digits</p>
```

## CSS

```css
.otp {
  display: flex;
  gap: 0.5rem;
}
.otp input {
  width: 3rem;
  height: 3.5rem;
  border: 1px solid #8c959f;
  border-radius: 8px;
  font-size: 1.5rem;
  text-align: center;
}
```

## Hints

1. Use the `input` event for typing, not `keydown`: phones don't send useful keys. Keep only the last digit of the value.
2. `Backspace` in an empty box changes nothing, so there is no `input` event. This one needs `keydown`.
3. In `paste`, call `event.preventDefault()`, read `event.clipboardData.getData('text')`, remove everything with `replace(/\D/g, '')`, and share the digits out.

## Starter

```js
function createOtp(root, onComplete) {
  const boxes = [...root.querySelectorAll('input')];

  // Your code here
}

createOtp(document.querySelector('.otp'), (code) => {
  document.querySelector('#answer').textContent = `Checking ${code}…`;
});
```

## Tests

```js
const fresh = () => {
  document.body.innerHTML = pageHtml;
  const root = document.querySelector('.otp');
  const codes = [];
  createOtp(root, (code) => codes.push(code));
  const boxes = [...root.querySelectorAll('input')];
  boxes[0].focus();
  return {
    boxes,
    codes,
    values: () => boxes.map((box) => box.value),
    focused: () => boxes.indexOf(document.activeElement),
    type: (text) => {
      const box = document.activeElement;
      box.value += text;
      box.dispatchEvent(new InputEvent('input', { bubbles: true, data: text }));
    },
    back: () => {
      const box = document.activeElement;
      const event = new KeyboardEvent('keydown', {
        key: 'Backspace',
        bubbles: true,
        cancelable: true,
      });
      if (!box.dispatchEvent(event) || document.activeElement !== box || !box.value) return;
      box.value = '';
      box.dispatchEvent(new InputEvent('input', { bubbles: true }));
    },
    paste: (box, text) => {
      const event = new Event('paste', { bubbles: true, cancelable: true });
      Object.defineProperty(event, 'clipboardData', { value: { getData: () => text } });
      box.dispatchEvent(event);
    },
  };
};
test('a digit moves the focus on', () => {
  const { type, focused, values } = fresh();
  type('1');
  expect(focused()).toBe(1);
  type('2');
  expect(focused()).toBe(2);
  expect(values()).toEqual(['1', '2', '', '']);
});
test('letters are removed, and the focus stays', () => {
  const { type, focused, values } = fresh();
  type('a');
  expect(values()[0]).toBe('');
  expect(focused()).toBe(0);
});
test('the code is ready after the last digit, as text', () => {
  const { type, codes } = fresh();
  for (const digit of '012') type(digit);
  expect(codes).toEqual([]);
  type('3');
  expect(codes).toEqual(['0123']);
});
test('Backspace in an empty box goes back', () => {
  const { type, back, focused, values } = fresh();
  type('1');
  type('2');
  back();
  expect(focused()).toBe(1);
  expect(values()).toEqual(['1', '', '', '']);
});
test('Backspace in the first box is safe', () => {
  const { back, focused } = fresh();
  back();
  expect(focused()).toBe(0);
});
test('a pasted code fills all boxes', () => {
  const { boxes, paste, values, codes } = fresh();
  paste(boxes[2], ' 98-76 ');
  expect(values()).toEqual(['9', '8', '7', '6']);
  expect(codes).toEqual(['9876']);
});
test('pasting too few or too many digits', () => {
  const { boxes, paste, values, codes } = fresh();
  paste(boxes[0], '12');
  expect(values()).toEqual(['1', '2', '', '']);
  expect(codes).toEqual([]);
  paste(boxes[0], '123456');
  expect(values()).toEqual(['1', '2', '3', '4']);
});
```

## Solution

```js
function createOtp(root, onComplete) {
  const boxes = [...root.querySelectorAll('input')];

  function check() {
    const code = boxes.map((box) => box.value).join('');
    if (code.length === boxes.length) onComplete(code);
  }

  root.addEventListener('input', (event) => {
    const box = event.target;
    box.value = box.value.replace(/\D/g, '').slice(-1); // the last digit wins
    if (!box.value) return;
    boxes[boxes.indexOf(box) + 1]?.focus();
    check();
  });

  root.addEventListener('keydown', (event) => {
    const before = boxes[boxes.indexOf(event.target) - 1];
    if (event.key !== 'Backspace' || event.target.value || !before) return;
    event.preventDefault();
    before.value = '';
    before.focus();
  });

  root.addEventListener('paste', (event) => {
    event.preventDefault();
    const digits = event.clipboardData.getData('text').replace(/\D/g, '');
    boxes.forEach((box, i) => (box.value = digits[i] ?? ''));
    boxes[Math.min(digits.length, boxes.length - 1)].focus();
    check();
  });
}

createOtp(document.querySelector('.otp'), (code) => {
  document.querySelector('#answer').textContent = `Checking ${code}…`;
});
```

## Why

Three events, because people do three different things: `input` for typing, `keydown` for a Backspace that changes nothing, `paste` for the whole code. There is no `maxlength="1"`: it would cut the text before you see it, and typing over a full box would do nothing. `slice(-1)` keeps the newest digit instead.

## Remember

**`input` for text, `keydown` for keys that change nothing, `paste` for the rest.** And a code is text, not a number.

## Mistakes

- Using only `keydown` or `keyup` for typing. On Android, `event.key` is often `Unidentified`.
- `type="number"`: it accepts `e`, `+` and `-`, and drops leading zeros.
- Forgetting paste. Almost everybody pastes the code from an email.

## Follow-ups

### How does the phone fill in the code from the SMS?

`autocomplete="one-time-code"` on the first box. The keyboard offers the code, and it arrives as one `input` event with several digits. To support that, share the digits out in `input` too, as in `paste`.

### Is one single input better?

Often yes: one input with wide `letter-spacing` looks the same. Paste, Backspace and screen readers then work by themselves. Tell the interviewer, then build what they ask for.

### What must the server do?

Limit the number of tries and let the code expire after some minutes. Four digits are only 10,000 codes.
