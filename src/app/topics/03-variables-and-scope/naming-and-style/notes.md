## Definition

A variable name must start with a letter, `_` or `$`, and can then contain letters, digits, `_` and `$`. Names are **case-sensitive**, and reserved words like `let`, `class` or `return` can't be used. Beyond the rules, good names follow conventions: **camelCase** for variables and functions, **PascalCase** for classes, **UPPER_SNAKE_CASE** for fixed configuration, and names that say what the value **is**.

## Example

Case matters: these are three different variables.

```js run
const hero = 'Naruto';
const Hero = 'Sasuke';
const HERO = 'Sakura';

console.log(hero, Hero, HERO);
```

```output
Naruto Sasuke Sakura
```

## How it works

**The rules** (break them and the code won't run):

- Start with a letter, `_` or `$`; never a digit: `user1` is fine, `1user` is a `SyntaxError`.
- No spaces or hyphens: `first-name` means `first minus name`.
- No reserved words: `let`, `const`, `class`, `function`, `return`, `new`, `this`, `if`, `for`…
- Letters from any language work (`const café = 1`), but stick to English ASCII in shared code.

**The conventions** (what most JavaScript code looks like):

```js
const userName = 'Mikasa'; // camelCase: variables and functions
function getUserName() {} // functions: a verb first
class UserProfile {} // PascalCase: classes
const MAX_RETRIES = 3; // UPPER_SNAKE_CASE: fixed config values
const isLoggedIn = true; // booleans: is / has / can / should
const users = []; // arrays: plural nouns
```

**Declaring well:**

```js run
// Declare close to where it's used, one per line, const first
const prices = [250, 120, 90];
let total = 0;

for (const price of prices) {
  total += price;
}

const hasDiscount = total > 300;
console.log(total, hasDiscount);
```

```output
460 true
```

Good names make comments unnecessary: `const daysUntilExpiry = 7` says more than `const d = 7; // days until expiry`.

## Key points

- **Rules:** start with a letter, `_` or `$`; no digits first, no spaces, no reserved words; case-sensitive.
- **camelCase** variables and functions, **PascalCase** classes, **UPPER_SNAKE_CASE** fixed constants.
- **Say what it is:** `users` not `arr`, `isOpen` not `flag`, `retryCount` not `n`.
- **Short names are fine** for tiny [[scope|scopes]]: `i` in a loop, `a, b` in a sort callback.
- **`const` first, `let` only if it changes, no `var`;** one declaration per line, close to its use.
- **A formatter and a linter** (Prettier, ESLint) keep style consistent so reviews can focus on logic.

## Remember

- Names: start with a letter, `_` or `$`; case-sensitive; no reserved words.
- camelCase for values, PascalCase for classes, and names that describe the value.
