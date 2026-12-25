## Remember

**Currying** turns a function with many arguments into a chain of functions that take one argument each: `add(1, 2)` becomes `add(1)(2)`.

## Answer

Each call remembers its argument in a closure, and the last one runs the real function. I use it to make a ready function from a general one: a price formatter with the currency already set, or a logger with a fixed prefix.

## Add this

- Partial application is similar, but it fixes some arguments at once and returns one function for the rest. `bind` does that.
- A general `curry` helper compares how many arguments it has with `fn.length`.

## Proof

```js run
const formatPrice = (symbol) => (amount) => `${symbol}${amount.toFixed(2)}`;

const rupees = formatPrice('₹');
console.log(rupees(499), rupees(20.5));

const add = (a, b, c) => a + b + c;
const add5 = add.bind(null, 2, 3); // partial application
console.log(add5(10));
```

```output
₹499.00 ₹20.50
15
```

## Trap

Only showing `add(1)(2)(3)`. The interviewer wants to know why. Give a real use: set the first argument once, use the result in many places.

## Follow-ups

### Write a `curry` function.

Collect the arguments. When there are at least `fn.length` of them, call `fn`. If not, return a function that takes more. It is one of the problems on this site.

### Write `sum(1)(2)(3)()`.

Return a function that keeps the total in a closure. When it is called without an argument, it returns the total.
