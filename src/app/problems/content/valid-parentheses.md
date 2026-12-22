## Problem

Write `isValid(text)`: the text holds only the brackets `()[]{}`. Return `true` when every bracket is closed by the same type, in the right order.

## Examples

- `isValid('([]{})')` → `true`
- `isValid('(]')` → `false`: wrong type
- `isValid('([)]')` → `false`: right types, wrong order
- `isValid('((')` → `false`: never closed

## Ask first

- **Can there be other characters?** Not here. In real code you would skip them.
- **Is an empty text valid?** Yes.

## Hints

1. The bracket opened last must be closed first. Which data structure works like that?
2. Push every opening bracket on a stack (an array).
3. For a closing bracket, `pop()` the stack: it must be the matching opening bracket. At the end the stack must be empty.

## Starter

```js
function isValid(text) {
  // Your code here
}

console.log(isValid('([]{})')); // true
```

## Tests

```js
test('nested and side by side', () => expect(isValid('([]{})')).toBe(true));
test('wrong type', () => expect(isValid('(]')).toBe(false));
test('wrong order', () => expect(isValid('([)]')).toBe(false));
test('never closed', () => expect(isValid('((')).toBe(false));
test('closed without opening', () => expect(isValid('))')).toBe(false));
test('an empty text', () => expect(isValid('')).toBe(true));
```

## Approach: Remove pairs

Time O(n²), space O(n)

Delete `()`, `[]` and `{}` again and again. If nothing is left, it was valid. Easy to explain, but it reads the text many times.

```js
function isValid(text) {
  let before;
  do {
    before = text;
    text = text.replace('()', '').replace('[]', '').replace('{}', '');
  } while (text !== before);

  return text === '';
}
```

## Approach: A stack

Time O(n), space O(n)

Last opened, first closed: that is a stack. Push what opens. When something closes, it must match the top of the stack.

```js
function isValid(text) {
  const pairs = { ')': '(', ']': '[', '}': '{' };
  const stack = [];

  for (const bracket of text) {
    if (!pairs[bracket]) {
      stack.push(bracket);
    } else if (stack.pop() !== pairs[bracket]) {
      return false;
    }
  }

  return stack.length === 0;
}
```

## Watch

```js
isValid('{[()]}');
```

## Remember

"Nested", "matching", "undo the last one": use a stack. In JavaScript that is an array with `push` and `pop`.

## Mistakes

- Only counting brackets: `'([)]'` has the right counts and is still wrong.
- Forgetting the last check, so `'(('` returns `true`.
- Worrying about `pop()` on an empty array. It returns `undefined`, which matches nothing, so the result is right.

## Follow-ups

### Return the position of the first wrong bracket.

Push the index too, for example `[bracket, i]`. On a mismatch return `i`; if something is left at the end, return the index on the stack.

### Where is this used in real life?

Code editors, JSON and HTML parsers, and undo history all use a stack in this way.
