## Remember

All three set **`this`**. **`call`** takes arguments one by one, **`apply`** takes an array, **`bind`** returns a new function for later.

## Answer

`call` and `apply` run the function now. `bind` doesn't run it: `this` stays fixed in the new function for good, and it can also fix the first arguments. I use `bind` when I pass a method as a callback.

## Add this

- Memory help: **a**pply takes an **a**rray, **c**all takes **c**ommas, **b**ind gives a function **b**ack.
- Since spread exists, `fn(...list)` does most of what `apply` was used for.

## Proof

```js run
function introduce(greeting, mark) {
  return `${greeting}, I am ${this.name}${mark}`;
}
const luffy = { name: 'Luffy' };

console.log(introduce.call(luffy, 'Yo', '!'));
console.log(introduce.apply(luffy, ['Yo', '!']));

const hello = introduce.bind(luffy, 'Hello');
console.log(hello('.'));
```

```output
Yo, I am Luffy!
Yo, I am Luffy!
Hello, I am Luffy.
```

## Trap

Binding twice. `fn.bind(a).bind(b)` keeps `a`. The first `bind` wins, and `call` can't change it either.

## Follow-ups

### Write your own bind.

Return a function that calls the original: `return (...rest) => fn.apply(context, [...fixed, ...rest])`. The full version also handles `new`.

### Can you use call on an arrow function?

You can call it that way, but `this` is ignored. An arrow function has no own `this` to set. The arguments still arrive.
