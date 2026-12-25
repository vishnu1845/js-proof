## Remember

**Strict mode** makes JavaScript throw errors for mistakes that it would silently ignore.

## Answer

I turn it on with `'use strict'` at the top of a file or a function. But I almost never write it, because modules and classes are always strict. The main effects: assigning to an undeclared variable throws, and `this` in a normal function call is `undefined`, not the window.

## Add this

- Writing to a read-only property or a frozen object throws, too.
- `with`, duplicate parameter names and old octal numbers like `010` are not allowed.

## Proof

```js run script
function sloppy() {
  score = 10; // no let: creates a global
  return typeof this;
}
function strict() {
  'use strict';
  try {
    points = 10;
  } catch (error) {
    console.log(error.name);
  }
  return typeof this;
}

console.log(sloppy(), score);
console.log(strict());
```

```output
object 10
ReferenceError
undefined
```

## Trap

"I always add `'use strict'`." In a module or a class it does nothing, because they are strict already. Saying that shows you know why.

## Follow-ups

### Where must `'use strict'` stand?

As the first statement of the file or the function. After any other code it is just a string.

### Can strict mode break old code?

Yes, code that relied on the silent mistakes. That is why it had to be opt-in.
