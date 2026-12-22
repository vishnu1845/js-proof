## Definition

`this` is a special value that every regular function gets **when it is called**. It is not fixed by where the function is written, but by **how it is called**: the same function can see a different `this` on every call. (Arrow functions are the exception: they don't get their own `this` at all, see lesson 7.)

## Example

One function, four callers, four different values of `this`:

```js run
function whoAmI() {
  return this ? this.name : 'no this';
}

const naruto = { name: 'Naruto', whoAmI };
const sasuke = { name: 'Sasuke', whoAmI };

console.log(naruto.whoAmI());
console.log(sasuke.whoAmI());
console.log(whoAmI.call({ name: 'Kakashi' }));
console.log(whoAmI());
```

```output
Naruto
Sasuke
Kakashi
no this
```

## How it works

Every call of a regular function creates a new [[execution-context|execution context]] (Topic 10), and `this` is decided right then, from the **shape of the call**:

| How it's called                       | `this` is                                          | Rule             |
| ------------------------------------- | -------------------------------------------------- | ---------------- |
| `whoAmI()`                            | `undefined` (strict) or the global object (sloppy) | default binding  |
| `naruto.whoAmI()`                     | `naruto`, the object before the dot                | implicit binding |
| `whoAmI.call(obj)` / `apply` / `bind` | `obj`                                              | explicit binding |
| `new WhoAmI()`                        | the brand-new object                               | `new` binding    |

The function body never changes. `naruto.whoAmI` and `sasuke.whoAmI` are the **same function**; only the call is different.

That's the opposite of [[scope|scope]]. A function's variables come from where it's **written** ([[lexical-scope|lexical scope]], Topic 11), but its `this` comes from where it's **called**. Mixing these two up is the root of most `this` bugs.

So, to answer "what is `this` here?", don't look at the function. Find the line that **calls** it, and check which of the four rules that call matches. The next lessons cover each rule, then lesson 9 puts them in order.

## Key points

- **`this` is set per call,** not when the function is defined.
- **Same function, different calls, different `this`.**
- **Four rules:** default, implicit (`obj.fn()`), explicit (`call`/`apply`/`bind`), `new`.
- **Arrow functions** have no own `this`; they use the one around them.
- **Scope is lexical, `this` is dynamic:** variables come from where code is written, `this` from how it's called.
- **To find `this`, look at the call site,** not the function.

## Remember

- `this` depends on how the function is called, not where it's written.
- Look at the call: `fn()`, `obj.fn()`, `fn.call(x)` or `new Fn()`.
