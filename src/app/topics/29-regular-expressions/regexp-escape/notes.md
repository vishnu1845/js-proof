## Definition

**`RegExp.escape(text)`** makes any text safe to put into a regular expression: special characters lose their special meaning.

It came with ES2025. You need it when a part of the pattern comes from a user.

## Example

```js run
const search = 'C++ (fast)';
const pattern = new RegExp(RegExp.escape(search), 'i');

console.log(pattern.test('I learn c++ (fast) today'));
```

```output
true
```

## How it works

Without escaping, two bad things can happen. The pattern is **wrong**:

```js run
const search = '3.5';

console.log(new RegExp(search).test('375')); // . means any character
console.log(new RegExp(RegExp.escape(search)).test('375'));
```

```output
true
false
```

Or it's **broken** and throws, and your search page crashes because somebody typed a bracket:

```js run
try {
  new RegExp('(naruto');
} catch (error) {
  console.log(error.name);
}
```

```output
SyntaxError
```

It can even be an attack: a user could type a pattern that takes forever (next lesson).

**Highlighting search results** is the typical use:

```js run
function highlight(text, search) {
  const pattern = new RegExp(RegExp.escape(search), 'gi');
  return text.replace(pattern, (match) => `[${match}]`);
}

console.log(highlight('What? Really what?', 'what?'));
```

```output
[What?] Really [what?]
```

**For older browsers,** this line is the classic replacement:

```js
const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
```

## Key points

- **The result can look strange:** the first letter may become `\x6e`. That's on purpose, so it can't join with the text before it.
- **It's only for regex.** For HTML or SQL you need other tools.
- **Maybe you don't need a regex:** `text.includes(search)` and `text.replaceAll(search, x)` need no escaping.

## Remember

- Text from a user into a regex? `RegExp.escape` first.
- Or use `includes` and `replaceAll`.
