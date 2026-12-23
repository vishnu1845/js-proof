## Definition

**ReDoS** means: an attacker sends a text for which your regular expression needs **minutes or years**. On a server, one such request stops everybody.

The reason is a pattern with several ways to match the same text, like `(a+)+$`.

## Example

```js run
let steps = 0;

// What the engine does for /^(a+)+$/ : try every way to split the text
function tryAll(text, i = 0) {
  steps++;
  if (i === text.length) return true;
  for (let end = i + 1; end <= text.length && text[end - 1] === 'a'; end++) {
    if (tryAll(text, end)) return true;
  }
  return false;
}

for (const n of [5, 10, 15]) {
  steps = 0;
  tryAll('a'.repeat(n) + '!');
  console.log(`${n} letters → ${steps} steps`);
}
```

```output
5 letters → 32 steps
10 letters → 1024 steps
15 letters → 32768 steps
```

## How it works

Five more letters, 32 times more steps. With 40 letters it doesn't end today. Topic 29 explains the details. Here's how you protect an application:

1. **Limit the length first.** An email has at most 254 characters, a name 100. That alone stops most attacks.
2. **Write patterns with only one way to match:** `[^@\s]+@[^@\s]+` instead of `(\w+\.?)+@…`.
3. **Never build a regex from user text** without `RegExp.escape`.
4. **Let a tool search:** `eslint-plugin-regexp` finds dangerous patterns, also in code reviews.
5. **On the server:** engines like RE2 always need linear time.

```js run
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/; // a - must separate the parts: only one way

const isSlug = (text) => text.length <= 100 && SLUG.test(text);

console.log(isSlug('big-o-for-js'), isSlug('-bad-'), isSlug('a'.repeat(5000)));
```

```output
true false false
```

**It's not only regex.** Other inputs can also make your app slow: huge JSON, `?limit=1000000`, deep nesting. The rule is the same: put a limit on everything that comes from outside.

## Key points

- **In the browser** the attacker only hurts himself, unless the text comes from other users (a chat message!).
- **In Node** one request blocks all others, because there's one thread.
- **Copied patterns from the internet** are often vulnerable, especially for emails and URLs.

## Remember

- Limit the length, one way to match, no regex from users.
- One slow regex stops a whole Node server.
