## Remember

**`==`** converts the types if they are different, and then compares. **`===`** compares type and value, and never converts.

## Answer

The rules of `==` are easy to forget, so I always use `===`. The one place where `==` is useful is `value == null`, because it is true for both `null` and `undefined`.

## Add this

- Objects are equal only when they are the same object. The content doesn't matter.
- `NaN` isn't equal to anything, also not to itself. Use `Number.isNaN()`.

## Proof

```js run
console.log(1 == '1', 1 === '1');
console.log(null == undefined, null == 0);
console.log(NaN === NaN, Object.is(NaN, NaN));
console.log([1] === [1]);
```

```output
true false
true false
false true
false
```

## Trap

"`==` compares only the value" is not right. It converts first, and that gives surprises: `'' == 0` is `true`, `'0' == false` is `true`, but `'' == '0'` is `false`.

## Follow-ups

### What does Object.is do differently from ===?

Only two cases: `Object.is(NaN, NaN)` is `true`, and `Object.is(0, -0)` is `false`.

### How do you compare two objects by content?

Compare key by key, and go deeper for nested objects. `JSON.stringify` works for simple data, but only when the keys are in the same order.
