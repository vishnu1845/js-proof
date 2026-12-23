## Definition

**SOLID** are five rules for code that can be changed easily: **S**ingle responsibility, **O**pen/closed, **L**iskov substitution, **I**nterface segregation, **D**ependency inversion.

They come from [[class|classes]], but the ideas fit functions and modules, too.

## Example

The last one, **D**, is the most useful: don't create what you need, let it be **given** to you.

```js run
// createClock doesn't know where the time comes from
const createGreeter = (getHour) => () => (getHour() < 12 ? 'Good morning' : 'Hello');

const greet = createGreeter(() => new Date().getHours()); // in the app
const testGreet = createGreeter(() => 8); // in a test

console.log(typeof greet(), testGreet());
```

```output
string Good morning
```

## How it works

|       | In one sentence                                | In JavaScript                                                     |
| ----- | ---------------------------------------------- | ----------------------------------------------------------------- |
| **S** | One reason to change                           | one function does one thing, one file has one topic               |
| **O** | New behavior without changing old code         | a table of functions (strategy), callbacks                        |
| **L** | A subclass must work wherever the parent works | don't override a method so that it throws or means something else |
| **I** | Don't ask for more than you need               | small parameters: `getName({ name })`, not the whole app          |
| **D** | Depend on an idea, not on a detail             | pass `fetch`, the clock or the storage in                         |

**S in practice.** This function has three reasons to change: the rules, the server, and the text:

```js
// Before
async function register(user) {
  if (!user.email.includes('@')) throw new Error('Bad email');
  await fetch('/users', { method: 'POST', body: JSON.stringify(user) });
  document.querySelector('#message').textContent = 'Welcome!';
}

// After: each part has one job and can be tested alone
async function register(user, { validate, save, notify }) {
  validate(user);
  await save(user);
  notify('Welcome!');
}
```

**L, the famous example:** a penguin is a bird, but if `Bird` has `fly()`, then `Penguin` breaks every code that lets birds fly. Better: give `fly` only to those who can.

## Key points

- **They're advice, not laws.** Three simple lines don't need five files.
- **Two other rules** you should know: **DRY** (don't repeat yourself) and **YAGNI** (you aren't gonna need it). They often pull in the other direction.
- **In the interview:** name the five, explain one or two with an example from your own work. That's worth more than five definitions.

## Remember

- S one job · O add, don't change · L keep promises · I ask for little · D let it be given.
