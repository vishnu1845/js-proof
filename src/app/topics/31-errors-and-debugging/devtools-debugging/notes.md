## Definition

A **breakpoint** stops your code at one line, so you can look at every variable and go on step by step.

You click on a line number in the browser's DevTools, or write the statement **`debugger`** in your code.

## Example

```js run
function total(prices) {
  let sum = 0;
  for (const price of prices) {
    // debugger; // with DevTools open, the code would stop here in every round
    sum += price;
  }
  return sum;
}

console.log(total([100, '50', 25])); // a bug: why is this text?
```

```output
1005025
```

## How it works

With a breakpoint on `sum += price` you see it in the second round: `price` is `'50'`, with quotes. It's text, so `+` joins instead of adding. No guessing needed.

**The buttons:**

| Button    | What it does                           |
| --------- | -------------------------------------- |
| Resume    | run to the next breakpoint             |
| Step over | run this line, don't go into functions |
| Step into | go into the function on this line      |
| Step out  | finish this function and stop after it |

**What to look at while it's stopped:** _Scope_ (all variables), _Call stack_ (who called this), _Watch_ (values you care about), and the console, where you can run any code with the current variables.

**Better kinds of breakpoints** (right-click on the line number):

- **Conditional:** stops only if `price < 0`. Good for loops with 1,000 rounds.
- **Logpoint:** prints something without stopping, and without changing your code.
- **Pause on exceptions:** stops at the line that throws, with all variables still there.
- **DOM breakpoint:** stops when somebody changes this element.

**A good way to find a bug:**

1. Make it happen again, always in the same way.
2. Say what you expect, and what you get.
3. Cut the way in half: is the value right in the middle? Then the bug is after it.
4. Fix the cause, not the place where it shows.

You can practice stepping right here: press **Step** on any example of this site.

## Key points

- **`debugger` does nothing** when DevTools are closed. Still, never commit it.
- **Source maps** let you debug your TypeScript, not the built code.
- **In Node:** `node --inspect-brk app.js`, then open `chrome://inspect`, or simply use the VS Code debugger.
- **Explaining the bug aloud** to somebody (or to a rubber duck) really works.

## Remember

- Step over = this line, step into = go inside, step out = leave.
- Conditional breakpoints for loops, "pause on exceptions" for crashes.
